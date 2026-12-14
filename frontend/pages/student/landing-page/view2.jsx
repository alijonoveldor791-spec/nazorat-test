// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view2(scope) {
  return (
    <section
      className={'grid grid-cols-2 gap-4 border-y border-slate-200 py-8 sm:grid-cols-4 dark:border-slate-800'}
    >
      {
        <div>
          {
            <p className={'font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {'4 qadam'}
            </p>
          }
          {
            <p className={'mt-1 text-sm text-slate-500 dark:text-slate-400'}>
              {'Hisobdan keyin testga kirish'}
            </p>
          }
        </div>
      }
      {
        <div>
          {
            <p className={'font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {'189 ball'}
            </p>
          }
          {
            <p className={'mt-1 text-sm text-slate-500 dark:text-slate-400'}>
              {'DTM standart blok baholash'}
            </p>
          }
        </div>
      }
      {
        <div>
          {
            <p className={'font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {'MathML'}
            </p>
          }
          {
            <p className={'mt-1 text-sm text-slate-500 dark:text-slate-400'}>
              {'Word formulalarni aniq chiqarish'}
            </p>
          }
        </div>
      }
      {
        <div>
          {
            <p className={'font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white'}>
              {'100%'}
            </p>
          }
          {
            <p className={'mt-1 text-sm text-slate-500 dark:text-slate-400'}>
              {'Server vaqti va natija nazorati'}
            </p>
          }
        </div>
      }
    </section>
  );
}
