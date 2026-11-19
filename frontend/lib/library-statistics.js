// Maktab bazasining fan, mavzu, chorak va test sonlarini umumlashtiradi.
const normalize = (value) =>
  String(value || '')
    .trim()
    .replace(/\s+/g, ' ');
const subjectKey = (value) => normalize(value).toLocaleLowerCase('uz');
export function libraryStatistics(topics, tests) {
  const subjects = new Map();
  const ensure = (value) => {
    const label = normalize(value) || 'Fan belgilanmagan';
    const key = subjectKey(label);
    if (!subjects.has(key)) subjects.set(key, { subject: label, topics: [], tests: [] });
    return subjects.get(key);
  };
  for (const topic of topics) ensure(topic.subject).topics.push(topic);
  for (const test of tests) ensure(test.subject).tests.push(test);
  const quartersFor = (test) => {
    const values = [
      ...(test.libraryQuarters || []),
      ...(test.composition?.topics || []).map((item) => item.quarter),
    ];
    return [...new Set(values.map(Number).filter((q) => [1, 2, 3, 4].includes(q)))];
  };
  const summarize = (topicRows, testRows) => ({
    topics: topicRows.length,
    questions: topicRows.reduce((sum, item) => sum + (Number(item.count) || 0), 0),
    tests: testRows.length,
    active: testRows.filter((item) => item.active).length,
  });
  const rows = [...subjects.values()].sort((a, b) => a.subject.localeCompare(b.subject, 'uz'));
  return {
    total: {
      ...summarize(topics, tests),
      subjects: rows.filter((row) => row.subject !== 'Fan belgilanmagan').length,
    },
    quarters: [1, 2, 3, 4, 0].map((quarter) => {
      const matches = (test) => (quarter ? quartersFor(test).includes(quarter) : !quartersFor(test).length);
      const topicRows = topics.filter((item) => Number(item.quarter) === quarter);
      const testRows = tests.filter(matches);
      return {
        quarter,
        ...summarize(topicRows, testRows),
        subjects: rows
          .filter(
            (row) => row.topics.some((item) => Number(item.quarter) === quarter) || row.tests.some(matches)
          )
          .map((row) => ({
            subject: row.subject,
            ...summarize(
              row.topics.filter((item) => Number(item.quarter) === quarter),
              row.tests.filter(matches)
            ),
            names: row.topics
              .filter((item) => Number(item.quarter) === quarter)
              .map((item) => `${normalize(item.grade).replace(/(?:-?sinf)+$/i, '')}-sinf: ${item.name}`),
          })),
      };
    }),
  };
}
