// Maksimal ballga nisbatan natija ulushi va ko'rgazmali darajasini hisoblaydi.
export function scorePercent(row) {
  if (row.hasResult === false) return null;
  const weighted = row.dtmScore != null && Number.isFinite(Number(row.dtmScore));
  const score = Number(weighted ? row.dtmScore : row.score);
  const total = Number(weighted ? (row.maxScore ?? 189) : row.total);
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return null;
  return Math.round(Math.min(100, Math.max(0, (score / total) * 100)) * 10) / 10;
}
export function resultPerformance(row) {
  const value = scorePercent(row);
  if (value === null) return { percent: null, tone: 'pending', label: 'Baholanmagan' };
  if (value >= 86) return { percent: value, tone: 'excellent', label: 'Yuqori' };
  if (value >= 71) return { percent: value, tone: 'good', label: 'Yaxshi' };
  if (value >= 56) return { percent: value, tone: 'average', label: "O'rta" };
  return { percent: value, tone: 'low', label: 'Past' };
}
