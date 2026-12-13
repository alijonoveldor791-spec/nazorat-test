// Alohida blok yig'ish sahifasi sessiya, manbalar va sinflarni yuklaydi.
import { useCallback, useEffect, useState } from 'react';
import { useAdminSession } from '../../hooks/use-admin-session.js';
import { useToast } from '../../components/toast-context.jsx';
import { AdminShell } from '../../components/layout/admin-shell.js';
import { LoadingState } from '../../components/ui/loading-state.jsx';
import { adminApi } from '../../lib/api.js';
import { useNavigate } from '../../lib/navigation.js';
import { BlockBuilder } from './teacher-block-page/block-builder.jsx';
export function TeacherBlockPage() {
  const { session, loading: sessionLoading } = useAdminSession('teacher');
  const { toast } = useToast();
  const navigate = useNavigate();
  const [tests, setTests] = useState([]),
    [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true),
    [error, setError] = useState('');
  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [sourceTests, sourceClasses] = await Promise.all([adminApi('tests'), adminApi('classes')]);
      setTests(sourceTests);
      setClasses(sourceClasses);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    if (session && !sessionLoading) loadData();
  }, [session, sessionLoading, loadData]);
  if (sessionLoading || !session) return <LoadingState />;
  return (
    <AdminShell
      session={session}
      title="Blok test yaratish"
      subtitle="Testlarni tanlang, tarkibni tekshiring va sinf yoki guruhga saqlang."
      actions={
        <button
          type="button"
          className="results-secondary"
          onClick={() => navigate('/oqituvchi/savollar-bazasi')}
        >
          Savollar bazasiga qaytish
        </button>
      }
    >
      {loading ? (
        <LoadingState />
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={loadData}>
            Qayta urinish
          </button>
        </div>
      ) : (
        <BlockBuilder
          scope={{ tests, classes, toast, loadData: async () => navigate('/oqituvchi/savollar-bazasi') }}
        />
      )}
    </AdminShell>
  );
}
