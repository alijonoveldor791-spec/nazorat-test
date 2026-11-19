// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.
import { LoadingState } from '../../../components/ui/loading-state.jsx';
import { BookOpen } from '../../../components/icons.js';
import { EmptyState } from '../../../components/ui/empty-state.jsx';
import { view1 } from './view1.jsx';
export function view2(scope) {
  return (
    <div
      className={
        'rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900'
      }
    >
      {
        <div className={'flex items-center gap-3 border-b border-slate-200 pb-5 dark:border-slate-800'}>
          {<BookOpen className={'h-5 w-5 text-blue-600 dark:text-blue-400'} />}
          {
            <div>
              {
                <h1 className={'font-display text-xl font-bold text-slate-900 dark:text-white'}>
                  {'Ochiq testlar'}
                </h1>
              }
              {
                <p className={'text-xs text-slate-500 dark:text-slate-400'}>
                  {'Sinf va faol testni tanlab ishlash'}
                </p>
              }
            </div>
          }
        </div>
      }
      {scope.loading ? (
        <LoadingState label={"Ma'lumotlar yuklanmoqda..."} />
      ) : scope.classes.length === 0 ? (
        <div className={'pt-6'}>
          {
            <EmptyState
              title={'Ochiq sinf topilmadi'}
              description={
                'Maktab kodi bilan kirish uchun \u00ABKod bilan kirish\u00BB tugmasidan foydalaning.'
              }
            />
          }
        </div>
      ) : (
        view1(scope)
      )}
    </div>
  );
}
