// Savollar bazasiga Word hujjatdan test yaratish, tekshirish va saqlash oynasi.
import { useState } from 'react';
import { adminApi, adminPost } from '../../../lib/api.js';
import { Modal, ConfirmDialog } from '../../../components/ui/modal.jsx';
import { QuestionEditorList } from '../../../components/teacher/question-editor-list.js';
import { view7 } from '../teacher-test-editor-page/view7.jsx';
import { view8 } from '../teacher-test-editor-page/view8.jsx';
const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950';
export function LibraryCreateTest({ subject: initialSubject, onClose, onSaved, toast }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(initialSubject || '');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewBusy, setPreviewBusy] = useState(false);
  const [previewError, setPreviewError] = useState('');
  const [replacement, setReplacement] = useState(null);
  const [saving, setSaving] = useState(false);
  const busy = previewBusy || saving;
  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(null);
    setPreviewError('');
    if (file && (!/\.(doc|docx)$/i.test(file.name) || file.size > 4000000)) {
      event.target.value = '';
      setPreviewError('DOC yoki DOCX Word hujjatini tanlang (maks. 4 MB).');
      return;
    }
    setSelectedFile(file);
  };
  const handlePreview = async () => {
    if (busy) return;
    if (!selectedFile) return setPreviewError('Avval .doc yoki .docx Word faylini tanlang.');
    setPreviewBusy(true);
    setPreviewError('');
    try {
      const form = new FormData();
      form.append('file', selectedFile, selectedFile.name);
      const result = await adminApi('tests/preview', { method: 'POST', body: form });
      setPreviewError((result.warnings || []).map((warning) => warning.message).join(' '));
      if (questions.length) setReplacement(result.questions);
      else setQuestions(result.questions);
    } catch (error) {
      setPreviewError(error.message || "Faylni tahlil qilib bo'lmadi.");
    } finally {
      setPreviewBusy(false);
    }
  };
  const handleSave = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!title.trim() || !subject.trim() || !questions.length) {
      toast('Test nomi, fan va kamida bitta savol kiriting.', true);
      return;
    }
    setSaving(true);
    try {
      await adminPost('library/import', { title, subject, description, questions });
      toast('Test savollar bazasiga saqlandi.');
      onSaved();
    } catch (error) {
      toast(error.message || "Testni saqlab bo'lmadi.", true);
      setSaving(false);
    }
  };
  const scope = {
    questions,
    setQuestions,
    toast,
    previewBusy: busy,
    previewError,
    handleFileChange,
    handlePreview,
  };
  return (
    <>
      <Modal
        open
        onClose={() => !busy && onClose()}
        title="Test yaratish"
        size="lg"
        footer={
          <button
            type="submit"
            form="library-create-test"
            disabled={busy || !questions.length}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {saving ? 'Saqlanmoqda...' : 'Testni saqlash'}
          </button>
        }
      >
        <form id="library-create-test" onSubmit={handleSave} className="space-y-5">
          <fieldset disabled={busy} className="space-y-4">
            <label className="block space-y-1">
              <span>Test nomi</span>
              <input
                required
                maxLength={100}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className={INPUT_CLASS}
              />
            </label>
            <label className="block space-y-1">
              <span>Fan</span>
              <input
                required
                maxLength={100}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className={INPUT_CLASS}
              />
            </label>
            <label className="block space-y-1">
              <span>Izoh (ixtiyoriy)</span>
              <textarea
                maxLength={2000}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={INPUT_CLASS}
              />
            </label>
            {view7(scope)}
            {view8(scope)}
            <QuestionEditorList questions={questions} onChange={setQuestions} />
          </fieldset>
        </form>
      </Modal>
      <ConfirmDialog
        open={Boolean(replacement)}
        onClose={() => setReplacement(null)}
        title="Savollarni almashtirish"
        description="Mavjud savollar Word faylidagi savollar bilan almashtirilsinmi?"
        onConfirm={() => {
          setQuestions(replacement);
          setReplacement(null);
        }}
      />
    </>
  );
}
