// React komponenti orqali sahifa ko'rinishi va amallarini boshqaradi.
function normalizeName(value) {
  return value.trim().toLowerCase().replace(/['‘ʼ]/g, "'").replace(/\s+/g, ' ');
}
export { normalizeName };
