// React komponenti orqali sahifa ko'rinishi va amallarini boshqaradi.
const LETTERS = 'ABCDEF';
function buildSuggestedTitle(chosen) {
  if (!chosen.length) return '';
  const quarters = Array.from(new Set(chosen.map((t) => `${t.quarter}-chorak`))).join(', ');
  return `${String(chosen[0].grade).replace(/(?:-?sinf)+$/i, '')}-sinf ${chosen[0].subject} (${quarters})`;
}
export { LETTERS, buildSuggestedTitle };
