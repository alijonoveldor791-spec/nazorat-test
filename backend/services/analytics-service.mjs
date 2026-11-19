// Tahriri mos natijalardan savollar kesimidagi statistikani hisoblaydi.
import * as resultsRepo from '../repositories/results-repo.mjs';
import { findTest } from './test-service.mjs';
import { filterResultRows } from '../lib/result-filters.mjs';

export async function testAnalysis(id, params = new URLSearchParams()) {
  const test = await findTest(id);
  const results = filterResultRows(await resultsRepo.list(true), params).filter(
    (r) => r.testId === test.id && r.questions?.length && r.revision === test.updated
  );
  const questions = test.questions.map((question, index) => {
    const distribution = question.options.map(() => 0);
    let correct = 0,
      unanswered = 0,
      count = 0;
    for (const result of results) {
      const position = result.questions.findIndex((q) =>
        test.composition?.topics?.length
          ? q.q === question.q &&
            q.options.length === question.options.length &&
            [...q.options].sort().every((option, i) => option === [...question.options].sort()[i])
          : q.sourceIndex === index
      );
      if (position < 0) continue;
      count++;
      const choice = result.answers[position];
      if (choice === null || choice === undefined) {
        unanswered++;
        continue;
      }
      const snapshot = result.questions[position];
      const original = snapshot.sourceOptions?.[choice] ?? question.options.indexOf(snapshot.options[choice]);
      if (original >= 0) distribution[original]++;
      if (choice === snapshot.answer) correct++;
    }
    return {
      index,
      ...(question.contentFormat ? { contentFormat: question.contentFormat } : {}),
      q: question.q,
      count,
      percent: count ? Math.round((correct / count) * 100) : 0,
      distribution,
      unanswered,
    };
  });
  return {
    title: test.title,
    attempts: results.length,
    questions,
    hardest: [...questions].sort((a, b) => a.percent - b.percent).slice(0, 5),
  };
}
