// Yo'nalish nomlarini eski yozuvlarni o'zgartirmasdan bir xil solishtiradi.
import { string } from './validate.mjs';
import { hash } from './identity.mjs';
const cleanDirection = (value) =>
  String(value || '')
    .replace(/[‘’ʻʼ`]/g, "'")
    .replace(/\s*[-–—]\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
export const directionName = (value) =>
  string(cleanDirection(string(value, "Yo'nalish", 100)), "Yo'nalish", 100);
export const directionKey = (value) => cleanDirection(value).toLocaleLowerCase('uz');
export const sameDirection = (left, right) => directionKey(left) === directionKey(right);
export const directionId = (name, schoolId) => hash(`${schoolId || 'legacy'}|${directionKey(name)}`);
