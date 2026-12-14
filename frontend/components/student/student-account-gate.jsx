// Testga kirishdan avval o'quvchi sessiyasini tekshiradi va hisob shaklini ochadi.
import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import { PublicHeader } from '../layout/public-header.jsx';
import { StudentAuthForm } from './student-auth-form.jsx';
import { StudentAccountBar } from './student-account-bar.jsx';
const STUDENT_CONTEXT = createContext(null);
export const useStudentAccount = () => useContext(STUDENT_CONTEXT);
export function StudentAccountGate({ children }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    api('student-auth/session')
      .then((data) => {
        if (active) setStudent(data.student);
      })
      .catch((err) => {
        if (active && err.status !== 401) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [retry]);
  if (student)
    return (
      <STUDENT_CONTEXT.Provider value={student}>
        <StudentAccountBar student={student} onChange={setStudent} onLogout={() => setStudent(null)} />
        {children}
      </STUDENT_CONTEXT.Provider>
    );
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <PublicHeader ctaLabel="Bosh sahifa" ctaTo="/" showThemeToggle />
      <main className="mx-auto max-w-lg px-4 py-10">
        {loading ? (
          <p role="status">Sessiya tekshirilmoqda...</p>
        ) : error ? (
          <div role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => setRetry(retry + 1)}>
              Qayta urinish
            </button>
          </div>
        ) : (
          <StudentAuthForm
            onAuthenticated={(value) => {
              setStudent(value);
              const url = new URL(location.href);
              url.searchParams.delete('authError');
              url.searchParams.delete('auth');
              history.replaceState(history.state, '', url.pathname + url.search);
            }}
          />
        )}
      </main>
    </div>
  );
}
