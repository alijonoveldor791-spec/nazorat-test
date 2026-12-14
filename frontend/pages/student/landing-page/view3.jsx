// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view3(scope) {
  return (
    <ol className={'grid gap-6 md:grid-cols-3'}>
      {
        <li
          className={
            'rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <span className={'font-mono text-sm font-semibold tabular-nums text-blue-600 dark:text-blue-400'}>
              {'01. Kodlarni kiriting'}
            </span>
          }
          {
            <h3 className={'mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white'}>
              {'Maktab IDsi va test kodi'}
            </h3>
          }
          {
            <p className={'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300'}>
              {
                "Avval ro'yxatdan o'ting yoki hisobingizga kiring. Keyin o'qituvchingiz bergan maktab IDsini (masalan, SK-1001) va 6 raqamli test kodini kiriting."
              }
            </p>
          }
        </li>
      }
      {
        <li
          className={
            'rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <span className={'font-mono text-sm font-semibold tabular-nums text-blue-600 dark:text-blue-400'}>
              {'02. Shaxsingizni tanlang'}
            </span>
          }
          {
            <h3 className={'mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white'}>
              {'Sinf va ism-familiya'}
            </h3>
          }
          {
            <p className={'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300'}>
              {
                'Testga biriktirilgan sinf yoki guruhingizni tanlab, ism-familiyangizni kiriting va tasdiqlang.'
              }
            </p>
          }
        </li>
      }
      {
        <li
          className={
            'rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900'
          }
        >
          {
            <span className={'font-mono text-sm font-semibold tabular-nums text-blue-600 dark:text-blue-400'}>
              {'03. Testni yeching'}
            </span>
          }
          {
            <h3 className={'mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white'}>
              {'Savollar xaritasi va natija'}
            </h3>
          }
          {
            <p className={'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300'}>
              {
                "Savollar orasida erkin harakatlaning, ikkilangan savollarni belgilang va yakunda batafsil natijani ko'ring."
              }
            </p>
          }
        </li>
      }
    </ol>
  );
}
