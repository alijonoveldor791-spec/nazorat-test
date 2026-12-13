// Maktabning oddiy testlaridan belgilangan miqdorda blok savollarini yig'adi.
import { randomInt } from 'node:crypto';
import { findAdminTest } from './test-service.mjs';
import { integer, string, questionsValid, object } from '../lib/validate.mjs';
import { scoringPolicy } from '../lib/scoring-policy.mjs';
import { fail } from '../lib/http.mjs';
export async function composeBlock(input) {
  object(input);
  if (!Array.isArray(input.sections) || input.sections.length !== 5)
    fail('Ikki mutaxassislik va uch majburiy fan tanlang.');
  if (input.mode !== 'dtm') fail('Blok test ballari avtomatik DTM tartibida belgilanadi.');
  const questions = [],
    used = new Set(),
    subjects = new Set();
  for (const [index, row] of input.sections.entries()) {
    object(row);
    const id = string(row.testId, 'Test', 100);
    if (used.has(id)) fail('Bir testni ikki marta tanlash mumkin emas.');
    used.add(id);
    const test = await findAdminTest(id);
    if (test.testType === 'block' || test.questions.some((q) => q.section))
      fail('Faqat oddiy testlarni tanlang.');
    const subject = string(test.subject, 'Manba testi fani', 100);
    const key = subject.toLowerCase().replace(/\s+/g, ' ').trim();
    if (index < 2 && subjects.has(key)) fail("Mutaxassislik fanlari turlicha bo'lsin.");
    if (index >= 2 && subjects.has(`required:${key}`)) fail("Majburiy fanlar turlicha bo'lsin.");
    subjects.add(index < 2 ? key : `required:${key}`);
    const count = integer(row.count, 'Savollar soni', 1, test.questions.length);
    if (count !== (index < 2 ? 30 : 10))
      fail(`${index + 1}-fan uchun ${index < 2 ? 30 : 10} ta savol tanlang.`);
    const pool = questionsValid(test.questions).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const section = {
      id: `block-${index + 1}`,
      type: index < 2 ? `${index + 1}-mutaxassislik fani` : 'Majburiy fan',
      subject,
    };
    questions.push(...pool.slice(0, count).map((q) => ({ ...q, section })));
  }
  if (questions.length > 200) fail('Jami 200 tadan oshmasin.');
  scoringPolicy(questions, input.mode, 'block');
  return { questions };
}
