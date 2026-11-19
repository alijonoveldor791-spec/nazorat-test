// Sahifa va urinish uchun yagona yengil skelet-yuklanish ko'rinishini yaratadi.

export function LoadingState({ label = 'Sahifa tayyorlanmoqda...' } = {}) {
  return (
    <section className={'page-skeleton'} role={'status'} aria-busy={'true'}>
      {
        <span className={'loading-brand'} aria-hidden={'true'}>
          {'N'}
        </span>
      }
      {<p className={'loading-label'}>{label}</p>}
      {<div className={'skeleton-line skeleton-title'} aria-hidden={'true'} />}
      {<div className={'skeleton-line'} aria-hidden={'true'} />}
      {
        <div className={'skeleton-cards'} aria-hidden={'true'}>
          {[0, 1, 2].map((key) => (
            <div key={key} className={'skeleton-card'} />
          ))}
        </div>
      }
    </section>
  );
}
