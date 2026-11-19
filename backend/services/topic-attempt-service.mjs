// Har yangi urinishda maktab mavzularidan belgilangan kvotalar bo'yicha savollar oladi.
import { findTopic } from './topic-service.mjs';
import { sampleTopics } from '../lib/topic-sampler.mjs';
import { questionsValid, integer } from '../lib/validate.mjs';
import { presentation } from '../lib/shuffle.mjs';
import { fail } from '../lib/http.mjs';
export async function prepareTopicAttempt(test, attemptId) {
  const quotas = test.composition.topics;
  if (!Array.isArray(quotas) || !quotas.length || quotas.length > 40)
    fail("Test mavzulari yaroqsiz. O'qituvchiga murojaat qiling.", 409);
  if (new Set(quotas.map((item) => item.id)).size !== quotas.length)
    fail('Test mavzulari takrorlangan.', 409);
  const choices = await Promise.all(
    quotas.map(async (item) => {
      const topic = await findTopic(item.id);
      return { topic, count: integer(item.count, 'Miqdor', 1, 200) };
    })
  );
  const total = choices.reduce((sum, item) => sum + item.count, 0);
  if (total > 200 || total !== test.questions.length)
    fail('Test mavzu miqdorlari mos emas. Qoralamani qayta tuzing.', 409);
  const selected = sampleTopics(choices);
  const questions = questionsValid(selected.map((item) => item.question));
  return {
    questions: presentation(questions, { ...test.settings, shuffleQuestions: true }, attemptId),
    topicSources: selected.map(({ question, ...source }) => source),
    topicSampling: true,
    sourceQuestionCount: questions.length,
  };
}
