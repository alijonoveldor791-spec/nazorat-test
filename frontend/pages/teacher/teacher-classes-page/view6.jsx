// Sahifaning alohida ko'rinish qismini DOM elementlari sifatida tasvirlaydi.

export function view6(scope) {
  return (
    <form id={'class-editor-form'} onSubmit={scope.handleSaveClass} className={'space-y-4'}>
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Tur'}</span>}
          {
            <select
              value={scope.formKind}
              onChange={(e) => scope.setFormKind(e.target.value)}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            >
              {<option value={'class'}>{'Sinf'}</option>}
              {<option value={'group'}>{'Guruh'}</option>}
            </select>
          }
        </label>
      }
      {scope.formKind === 'group' && (
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {"Yo'nalish nomi"}
            </span>
          }
          {
            <input
              type={'text'}
              required={true}
              maxLength={100}
              value={scope.formDirection}
              onChange={(e) => scope.setFormDirection(e.target.value)}
              placeholder={'Masalan: Matematika - Fizika'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      )}
      {
        <label className={'block space-y-1.5'}>
          {<span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>{'Nom'}</span>}
          {
            <input
              type={'text'}
              required={true}
              maxLength={60}
              value={scope.formName}
              onChange={(e) => scope.setFormName(e.target.value)}
              placeholder={scope.formKind === 'group' ? '1-guruh' : '7-A'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
        </label>
      }
      {
        <label className={'block space-y-1.5'}>
          {
            <span className={'text-sm font-medium text-slate-700 dark:text-slate-300'}>
              {"O'quvchilar ro'yxati (ixtiyoriy)"}
            </span>
          }
          {
            <textarea
              rows={6}
              value={scope.formRoster}
              onChange={(e) => scope.setFormRoster(e.target.value)}
              placeholder={'Aliyev Ali\nValiyeva Malika'}
              className={
                'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
              }
            />
          }
          {
            <span className={'block text-xs text-slate-500 dark:text-slate-400'}>
              {"Har qatorda bitta Familiya Ism. Ro'yxatdan qatorni olib tashlash o'quvchini o'chiradi."}
            </span>
          }
        </label>
      }
    </form>
  );
}
