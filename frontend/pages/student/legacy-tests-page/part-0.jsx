// Sahifaning holati, hodisalari yoki natijaviy ko'rinishini tayyorlaydi.

import { useEffect, useState } from 'react';
import { useNavigate } from '../../../lib/navigation.js';
import { PublicHeader } from '../../../components/layout/public-header.jsx';
import { ResumeAttemptBanner } from '../../../components/student/resume-attempt-banner.jsx';
import { api } from '../../../lib/api.js';
import { getBrowserKey, saveAttempt } from '../../../lib/attempt-storage.js';
import { view2 } from './view2.jsx';
import { TestRunnerPage } from '../test-runner-page.js';
import { requestExamFullscreen, openExam } from '../exam-entry.js';
import { useStudentAccount } from '../../../components/student/student-account-gate.jsx';
export function usePart0(scope) {
  const account = useStudentAccount();
  scope.navigate = useNavigate();
  [scope.classes, scope.setClasses] = useState([]);
  [scope.selectedClass, scope.setSelectedClass] = useState('');
  [scope.tests, scope.setTests] = useState([]);
  [scope.selectedTest, scope.setSelectedTest] = useState('');
  [scope.name, scope.setName] = useState(account?.name || '');
  [scope.surname, scope.setSurname] = useState(account?.surname || '');
  [scope.accessCode, scope.setAccessCode] = useState('');
  [scope.loading, scope.setLoading] = useState(true);
  [scope.busy, scope.setBusy] = useState(false);
  [scope.error, scope.setError] = useState('');
  [scope.started, scope.setStarted] = useState(false);
  useEffect(() => {
    api('classes')
      .then((rows) => {
        scope.setClasses(rows);
        if (rows.length > 0) scope.setSelectedClass(rows[0].id);
      })
      .catch((err) => scope.setError(err instanceof Error ? err.message : 'Sinflar yuklanmadi.'))
      .finally(() => scope.setLoading(false));
  }, []);
  useEffect(() => {
    if (!scope.selectedClass) {
      scope.setTests([]);
      scope.setSelectedTest('');
      return;
    }
    api(`tests?classId=${encodeURIComponent(scope.selectedClass)}`)
      .then((rows) => {
        scope.setTests(rows);
        scope.setSelectedTest(rows[0]?.id || '');
      })
      .catch((err) => scope.setError(err instanceof Error ? err.message : 'Testlar yuklanmadi.'));
  }, [scope.selectedClass]);
  scope.handleStart = async (e) => {
    e.preventDefault();
    if (!scope.selectedTest) {
      scope.setError('Avval testni tanlang.');
      return;
    }
    scope.setBusy(true);
    scope.setError('');
    try {
      await requestExamFullscreen();
      const attempt = await api(`tests/${encodeURIComponent(scope.selectedTest)}/start`, {
        method: 'POST',
        body: JSON.stringify({
          classId: scope.selectedClass,
          name: scope.name.trim(),
          surname: scope.surname.trim(),
          accessCode: scope.accessCode.trim() || undefined,
          browserKey: getBrowserKey(),
        }),
      });
      const saved = saveAttempt({
        ...attempt,
        answers: attempt.answers || Array(attempt.questions.length).fill(null),
        flags: [],
        current: 0,
        draftVersion: attempt.draftVersion || 0,
        dirty: false,
        clockReceivedAt: Date.now(),
      });
      if (!saved) throw new Error("Qurilmada saqlash imkoni yo'q. Brauzer sozlamalarini tekshiring.");
      openExam(scope.navigate);
    } catch (err) {
      scope.setError(err instanceof Error ? err.message : "Testni boshlab bo'lmadi.");
    } finally {
      scope.setBusy(false);
    }
  };
  return {
    done: true,
    value: scope.started ? (
      <TestRunnerPage />
    ) : (
      <div className={'min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100'}>
        {<PublicHeader ctaLabel={'Kod bilan kirish'} ctaTo={'/test-kirish'} />}
        {
          <main className={'mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6'}>
            {<ResumeAttemptBanner />}
            {view2(scope)}
          </main>
        }
      </div>
    ),
  };
}
