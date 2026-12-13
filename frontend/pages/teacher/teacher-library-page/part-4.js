// Sahifaning holati, hodisalari yoki natijaviy ko'rinishini tayyorlaydi.
import { usePendingAction } from '../../../hooks/use-pending-action.js';
import { useMemo } from 'react';
import { ApiError, adminApi, adminPost, getToken } from '../../../lib/api.js';
import { downloadBlob } from '../../../lib/format.js';
import { view28 } from './view28.jsx';
export function usePart4(scope) {
  scope.handleDownloadDocument = async (id, format, shared = false) => {
    try {
      const response = await fetch(
        `/api/admin/${shared ? 'shared-tests' : 'tests'}/${encodeURIComponent(id)}/document?format=${format}`,
        {
          headers: {
            Authorization: 'Bearer ' + getToken(),
          },
          cache: 'no-store',
        }
      );
      if (!response.ok) {
        const err = await response.json().catch(() => null);
        throw new Error(err?.error || "Hujjatni yuklab bo'lmadi.");
      }
      if (format === 'pdf') {
        const html = (await response.text())
          .replaceAll('href="/', `href="${window.location.origin}/`)
          .replaceAll('src="/', `src="${window.location.origin}/`);
        const blobUrl = URL.createObjectURL(
          new Blob([html], {
            type: 'text/html',
          })
        );
        const a = document.createElement('a');
        a.href = blobUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        a.click();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      } else {
        const blob = await response.blob();
        downloadBlob(
          format === 'key' ? 'javoblar-kaliti.docx' : 'test.docx',
          blob,
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        );
      }
    } catch (err) {
      scope.toast(err instanceof Error ? err.message : "Yuklab bo'lmadi.", true);
    }
  };
  scope.handlePublishOnline = async (e) => {
    e.preventDefault();
    if (!scope.publishTestId || !scope.pubClassId) {
      scope.toast('Sinf yoki guruhni tanlang.', true);
      return;
    }
    try {
      const cls = scope.classes.find((c) => c.id === scope.pubClassId);
      const res = await adminPost(`tests/${scope.publishTestId}/publish`, {
        classIds: [scope.pubClassId],
        direction: cls?.direction || '',
        settings: {
          timeLimitMin: scope.pubTime,
          maxAttempts: scope.pubAttempts,
          shuffleQuestions: scope.pubShuffleQ,
          shuffleOptions: scope.pubShuffleO,
        },
      });
      scope.setPublishTestId(null);
      scope.setPublishedCode(res.testCode?.value || null);
      await scope.loadData();
    } catch (err) {
      scope.toast(err instanceof ApiError ? err.message : 'Onlayn berishda xato yuz berdi.', true);
    }
  };
  const pendingAction = usePendingAction(scope.handlePublishOnline);
  scope.handlePublishOnline = pendingAction.run;
  scope.publishing = pendingAction.pending;
  scope.handleDeleteSavedTest = async () => {
    if (!scope.deleteTestId) return;
    try {
      await adminApi(`tests/${encodeURIComponent(scope.deleteTestId)}`, {
        method: 'DELETE',
      });
      scope.setDeleteTestId(null);
      scope.toast("Test o'chirildi.");
      await scope.loadData();
    } catch (err) {
      scope.toast(err instanceof ApiError ? err.message : "O'chirib bo'lmadi.", true);
    }
  };
  scope.totalBankQuestions = useMemo(() => scope.topics.reduce((sum, t) => sum + t.count, 0), [scope.topics]);
  scope.handleDeleteTopic = async () => {
    const topic = scope.deleteTopic;
    if (!topic || scope.deleteTopicBusy) return;
    scope.setDeleteTopicBusy(true);
    try {
      await adminApi(`topics/${encodeURIComponent(topic.id)}`, {
        method: 'DELETE',
        body: JSON.stringify({ version: topic.version }),
      });
      scope.handleUnselectTopic(topic.id);
      scope.setAmounts((previous) => {
        const next = { ...previous };
        delete next[topic.id];
        return next;
      });
      if (scope.inspectTopicData?.id === topic.id) {
        scope.setInspectTopicData(null);
        scope.setEditingQuestion(null);
      }
      if (scope.importTopicData?.id === topic.id) scope.setImportTopicData(null);
      if (scope.promptTopic?.id === topic.id) scope.setPromptTopic(null);
      if (scope.draft?.topics?.some((row) => row.id === topic.id)) scope.setDraft(null);
      scope.setDeleteTopic(null);
      scope.toast("Mavzu va uning savollari o'chirildi.");
      await scope.loadData();
    } catch (err) {
      scope.toast(err instanceof ApiError ? err.message : "Mavzuni o'chirib bo'lmadi.", true);
      if (err instanceof ApiError && [404, 409].includes(err.status)) {
        scope.setDeleteTopic(null);
        await scope.loadData();
      }
    } finally {
      scope.setDeleteTopicBusy(false);
    }
  };
  return {
    done: true,
    value: view28(scope),
  };
}
