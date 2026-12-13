// Yo'nalishlarni yagona tanlovga yig'adi va eski nom variantlarini moslashtiradi.
export const directionKey = (value) =>
  String(value || '')
    .replace(/[‘’ʻʼ`]/g, "'")
    .replace(/\s*[-–—]\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase('uz');
export const sameDirection = (left, right) => directionKey(left) === directionKey(right);
export function directionOptions(values) {
  const names = new Map();
  for (const value of values) {
    if (directionKey(value) && !names.has(directionKey(value))) names.set(directionKey(value), value);
  }
  return [...names.values()].sort((left, right) => left.localeCompare(right, 'uz'));
}
