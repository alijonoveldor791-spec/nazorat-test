// O'quvchi hisobini ko'rsatadi, parol yaratish va serverdan chiqishni boshqaradi.
import { useState } from 'react';
import { api } from '../../lib/api.js';
import { PasswordInput } from '../ui/password-input.jsx';
export function StudentAccountBar({ student, onChange, onLogout }) {
  const [open, setOpen] = useState(false);
  const [login, setLogin] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const changePassword = async (event) => {
    event.preventDefault();
    setMessage('');
    if (newPassword !== confirm) {
      setMessage('Parollar mos emas.');
      return;
    }
    setBusy(true);
    try {
      const data = await api('student-auth/password', {
        method: 'POST',
        body: JSON.stringify({ login, currentPassword, newPassword }),
      });
      onChange(data.student);
      setNewPassword('');
      setCurrentPassword('');
      setConfirm('');
      setMessage('Parol saqlandi. Boshqa sessiyalar bekor qilindi.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  const logout = async () => {
    setBusy(true);
    setMessage('');
    try {
      await api('student-auth/logout', { method: 'POST' });
      onLogout();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="border-b border-slate-200 bg-white px-4 py-3 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>
            {student.name} {student.surname}
            {student.login && ` (${student.login})`}
          </span>
          <div className="flex gap-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="text-blue-600 dark:text-blue-400"
            >
              {student.hasPassword ? 'Parolni almashtirish' : 'Login va parol yaratish'}
            </button>
            <button type="button" disabled={busy} onClick={logout}>
              Chiqish
            </button>
          </div>
        </div>
        {open && (
          <form onSubmit={changePassword} className="mt-4 max-w-md space-y-3">
            {!student.login && (
              <label className="block">
                Yangi login
                <input
                  className="block w-full rounded border bg-transparent p-2"
                  required
                  minLength={3}
                  maxLength={60}
                  autoComplete="username"
                  value={login}
                  onChange={(event) => setLogin(event.target.value)}
                />
              </label>
            )}
            {student.hasPassword && (
              <PasswordInput
                label="Joriy parol"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
              />
            )}
            <PasswordInput
              label="Yangi parol"
              required
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
            <PasswordInput
              label="Parolni takrorlang"
              required
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
            <button disabled={busy} className="rounded bg-blue-600 px-4 py-2 text-white">
              {busy ? 'Kutilmoqda...' : 'Saqlash'}
            </button>
          </form>
        )}
        {message && (
          <p role="status" className="mt-3 text-sm">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
