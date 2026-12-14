// O'quvchi kirishi, ro'yxatdan o'tishi va Google tugmasini ko'rsatadi.
import { useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import { PasswordInput } from '../ui/password-input.jsx';
const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white';
export function StudentAuthForm({ onAuthenticated }) {
  const [register, setRegister] = useState(new URLSearchParams(location.search).get('auth') === 'register');
  const [fields, setFields] = useState({ name: '', surname: '', login: '', password: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const [google, setGoogle] = useState(null);
  const [error, setError] = useState(
    new URLSearchParams(location.search).has('authError')
      ? "Google orqali kirish tugallanmadi. Qayta urinib ko'ring yoki login-parol bilan kiring."
      : ''
  );
  useEffect(() => {
    let active = true;
    api('student-auth/config')
      .then((data) => {
        if (active) setGoogle(data.googleEnabled);
      })
      .catch(() => {
        if (active) setGoogle(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const update = (key) => (event) => setFields({ ...fields, [key]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    if (register && fields.password !== fields.confirm) {
      setError('Parollar mos emas.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await api('student-auth/' + (register ? 'register' : 'login'), {
        method: 'POST',
        body: JSON.stringify(fields),
      });
      onAuthenticated(data.student);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold">{register ? "Ro'yxatdan o'tish" : "O'quvchi kirishi"}</h1>
      <p className="mt-2 text-sm text-slate-500">Hisobingizga kiring va test topshirishni boshlang.</p>
      <div className="my-5 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={busy}
          aria-pressed={!register}
          onClick={() => {
            setRegister(false);
            setError('');
          }}
          className={!register ? 'rounded-lg bg-blue-600 p-3 text-white' : 'rounded-lg border p-3'}
        >
          Kirish
        </button>
        <button
          type="button"
          disabled={busy}
          aria-pressed={register}
          onClick={() => {
            setRegister(true);
            setError('');
          }}
          className={register ? 'rounded-lg bg-blue-600 p-3 text-white' : 'rounded-lg border p-3'}
        >
          Ro'yxatdan o'tish
        </button>
      </div>
      <form onSubmit={submit} className="space-y-4">
        {register && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              Ism
              <input
                className={INPUT_CLASS}
                autoComplete="given-name"
                required
                maxLength={60}
                value={fields.name}
                onChange={update('name')}
              />
            </label>
            <label className="block">
              Familiya
              <input
                className={INPUT_CLASS}
                autoComplete="family-name"
                required
                maxLength={60}
                value={fields.surname}
                onChange={update('surname')}
              />
            </label>
          </div>
        )}
        <label className="block">
          Login
          <input
            className={INPUT_CLASS}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            minLength={3}
            maxLength={60}
            pattern="[a-zA-Z0-9][a-zA-Z0-9._\-]{2,59}"
            value={fields.login}
            onChange={update('login')}
          />
        </label>
        {register && (
          <p className="text-xs text-slate-500">
            3-60 belgi: lotin harflari, raqam, nuqta, defis yoki pastki chiziq.
          </p>
        )}
        <PasswordInput
          label="Parol"
          required
          minLength={6}
          autoComplete={register ? 'new-password' : 'current-password'}
          value={fields.password}
          onChange={update('password')}
        />
        {register && (
          <PasswordInput
            label="Parolni takrorlang"
            required
            autoComplete="new-password"
            value={fields.confirm}
            onChange={update('confirm')}
          />
        )}
        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="w-full rounded-xl bg-blue-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Kutilmoqda...' : register ? 'Hisob yaratish' : 'Kirish'}
        </button>
      </form>
      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
        {google ? (
          <a
            href={
              '/api/student-auth/google/start?returnTo=' +
              encodeURIComponent(location.pathname + location.search)
            }
            className="block rounded-xl border border-slate-300 p-3 text-center font-semibold dark:border-slate-700"
          >
            Google orqali davom etish
          </a>
        ) : (
          <button type="button" disabled className="w-full rounded-xl border p-3 opacity-50">
            Google orqali davom etish
          </button>
        )}
        {google === false && (
          <p className="mt-2 text-xs text-slate-500">
            Google orqali kirish hali yoqilmagan. Login va parol orqali davom etishingiz mumkin.
          </p>
        )}
      </div>
    </section>
  );
}
