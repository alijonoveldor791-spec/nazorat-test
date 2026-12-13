// Mavjud guruhni shu tahrirlash oynasida ochadi yoki yangi guruh formasiga qaytaradi.
export function ExistingGroupPicker({ scope }) {
  const groups = scope.classes
    .filter((row) => row.kind === 'group')
    .slice()
    .sort((left, right) => left.name.localeCompare(right.name, 'uz', { numeric: true }));
  return (
    <div className="space-y-1.5">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Mavjud guruh</span>
        <select
          value={scope.editingClass?.kind === 'group' ? scope.editingClass.id : ''}
          disabled={scope.saving || scope.directionBusy}
          onChange={(event) => scope.selectExistingGroup(event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        >
          <option value="">
            {scope.editingClass && scope.editingClass.kind !== 'group'
              ? 'Joriy sinfni guruhga aylantirish'
              : 'Yangi guruh yaratish'}
          </option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name} - {group.direction || "Yo'nalishsiz"} ({group.students?.length || 0} o'quvchi)
            </option>
          ))}
        </select>
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {scope.editingClass?.kind === 'group'
          ? "Tanlangan guruhning nomi, yo'nalishi va o'quvchilar ro'yxatini tahrirlashingiz mumkin."
          : groups.length
            ? 'Mavjud guruhni tanlang yoki yangi guruh yarating.'
            : "Hozircha guruh yo'q. Quyida yangi guruh yarating."}
      </p>
    </div>
  );
}
