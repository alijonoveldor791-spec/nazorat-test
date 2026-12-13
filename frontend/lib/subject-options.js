// Mavjud mavzu va testlardan takrorlanmagan fan nomlarini oladi.
export const subjectKey = (value) =>
  String(value || '')
    .trim()
    .replace(/[‘’ʻʼ`]/g, "'")
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('uz');
export function subjectOptions(topics = [], tests = []) {
  const subjects = new Map();
  for (const row of [...topics, ...tests]) {
    const label = String(row.subject || '')
      .trim()
      .replace(/\s+/g, ' ');
    if (label && !subjects.has(subjectKey(label))) subjects.set(subjectKey(label), label);
  }
  return [...subjects.values()].sort((a, b) => a.localeCompare(b, 'uz'));
}
