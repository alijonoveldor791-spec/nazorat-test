// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

import { Modal } from '../../../components/ui/modal.jsx';
import { copyToClipboard } from '../../../lib/format.js';
export function view27(scope) {
  return (
    <Modal
      open={Boolean(scope.publishedCode)}
      onClose={() => scope.setPublishedCode(null)}
      title={'Test kodi yaratildi'}
    >
      {scope.publishedCode && (
        <div className={'space-y-4 text-center'}>
          {
            <p className={'text-sm text-slate-600 dark:text-slate-300'}>
              {"O'quvchilar maktab IDsi va ushbu kod orqali kiradi:"}
            </p>
          }
          {
            <p className={'font-mono text-3xl font-bold tracking-widest text-slate-900 dark:text-white'}>
              {scope.publishedCode}
            </p>
          }
          {
            <button
              type={'button'}
              onClick={async () => {
                const ok = await copyToClipboard(scope.publishedCode);
                scope.toast(ok ? 'Kod nusxalandi.' : 'Nusxalanmadi.', !ok);
              }}
              className={
                'rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700'
              }
            >
              {'Kodni nusxalash'}
            </button>
          }
        </div>
      )}
    </Modal>
  );
}
