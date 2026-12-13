// Test metama'lumotlari, nusxalanadigan kod va mavzu belgilarini ko'rsatadi.
export function view9(scope, i, t, qCount, own) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.testCode.value);
      scope.toast('Nusxa olindi.');
    } catch {
      scope.toast("Kodni nusxalab bo'lmadi.", true);
    }
  };
  return (
    <div className="library-card-info">
      <div className="library-card-meta">
        <span>#{String((scope.currentSavedPage - 1) * scope.testPageSize + i + 1).padStart(2, '0')}</span>
        <span className={t.active ? 'library-badge-active' : 'library-badge-draft'}>
          {t.active ? 'Faol' : 'Qoralama'}
        </span>
        {t.testCode?.value && (
          <button type="button" onClick={copy} aria-label={`Kodni nusxalash: ${t.testCode.value}`}>
            Kod: {t.testCode.value}
          </button>
        )}
      </div>
      <h3 className="mt-1 text-base font-bold">{t.title}</h3>
      {t.subject && <p className="mt-1 text-sm">Fan: {t.subject}</p>}
      {t.description && (
        <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-500 dark:text-slate-400">
          Izoh: {t.description}
        </p>
      )}
      <div className="library-tags">
        <span>{qCount} savol</span>
        {t.composition?.topics?.length ? (
          t.composition.topics.map((topic) => (
            <span key={topic.id}>
              {topic.name} ({topic.count})
            </span>
          ))
        ) : (
          <span>{own ? 'Maktab testi' : 'Umumiy bank nusxasi'}</span>
        )}
      </div>
    </div>
  );
}
