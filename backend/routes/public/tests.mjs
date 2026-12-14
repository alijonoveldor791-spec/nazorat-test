// Ochiq test savollari va urinish boshlash HTTP yo'llari.
import { route } from '../../lib/route.mjs';
import { json } from '../../lib/http.mjs';
import { publicTests, publicTest } from '../../services/test-service.mjs';
import { startAttempt } from '../../services/attempt-service.mjs';
import { studentSession } from '../../services/student-session-service.mjs';
import { requireStudentOrigin } from '../../lib/student-cookie.mjs';
import { runWithAccess } from '../../lib/access-context.mjs';

export const routes = [
  route('GET', '/tests', ({ url }) =>
    publicTests(url.searchParams.get('classId'), url.searchParams.get('grade'))
  ),
  route('GET', '/tests/:id', ({ params }) => publicTest(params.id)),
  route('GET', '/test/:id', ({ params }) => publicTest(params.id)),
  route('POST', '/tests/:id/start', async ({ request, params, body, ip }) => {
    requireStudentOrigin(request);
    const { account } = await studentSession(request);
    const payload = await body();
    const result = await runWithAccess({ role: 'legacy_admin', studentAccount: account }, () =>
      startAttempt(params.id, payload, ip)
    );
    return json(result.value, result.status);
  }),
];
