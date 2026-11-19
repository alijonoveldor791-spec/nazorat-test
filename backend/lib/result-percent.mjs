// Natija statistikasi va saralashda maksimal ballga nisbatan ulushni hisoblaydi.
export function resultRatio(row) {
  const weighted = row.dtmScore != null && Number.isFinite(Number(row.dtmScore));
  const score = Number(weighted ? row.dtmScore : row.score);
  const total = Number(weighted ? (row.maxScore ?? 189) : row.total);
  return Number.isFinite(score) && Number.isFinite(total) && total > 0
    ? Math.min(1, Math.max(0, score / total))
    : 0;
}
