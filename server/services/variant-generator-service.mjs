// Ruxsatli testdan turli Word variantlari va ularga mos Excel kalitlarini bir paketga yig'adi.
import { randomUUID } from 'node:crypto';
import { zipSync } from 'fflate';
import { findTest } from './test-service.mjs';
import { requireOrigin } from './bank-policy-service.mjs';
import { prepareAttemptQuestions } from './question-bank-service.mjs';
import { presentation } from '../lib/shuffle.mjs';
import { integer } from '../lib/validate.mjs';
import { testDocx } from '../lib/test-document.mjs';
import { variantKeysXlsx } from '../lib/variant-keys-xlsx.mjs';
import { fail } from '../lib/http.mjs';
export async function generateVariants(id, input) {
  const count = integer(input.count, 'Variantlar soni', 1, 30);
  const test = await findTest(id);
  await requireOrigin(test, 'docx');
  await requireOrigin(test, 'key');
  const variants = [],
    files = {},
    signatures = new Set();
  let bytes = 0;
  for (let i = 0; i < count; i++) {
    let variant;
    for (let retry = 0; retry < 40; retry++) {
      const seed = randomUUID();
      const selected =
        test.composition?.topics?.length && test.origin?.type !== 'shared'
          ? await prepareAttemptQuestions(test, seed)
          : {
              questions: presentation(
                test.questions,
                { ...test.settings, shuffleQuestions: true, shuffleOptions: true },
                seed
              ),
            };
      const signature = JSON.stringify(selected.questions.map((q) => [q.q, q.options, q.answer]));
      if (signatures.has(signature)) continue;
      signatures.add(signature);
      variant = { ...test, title: `${test.title} (${i + 1}-variant)`, questions: selected.questions };
      break;
    }
    if (!variant) fail("So'ralgan miqdorda turli variant tuzib bo'lmadi. Miqdorni kamaytiring.", 409);
    const doc = testDocx(variant);
    bytes += doc.length;
    if (bytes > 4_000_000) fail('Variantlar paketi katta. Variantlar sonini kamaytiring.', 413);
    files[`variant-${i + 1}.docx`] = doc;
    variants.push(variant);
  }
  files['javoblar-kaliti.xlsx'] = variantKeysXlsx(variants);
  const zip = zipSync(files, { level: 0 });
  if (zip.length > 4_500_000) fail('Paket katta. Variantlar sonini kamaytiring.', 413);
  return new Response(zip, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="variantlar.zip"',
      'Cache-Control': 'no-store',
    },
  });
}
