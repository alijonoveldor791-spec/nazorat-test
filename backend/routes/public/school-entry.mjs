// Kodlar faqat POST body orqali o'tadigan o'quvchi kirish yo'llari.
import { route } from '../../lib/route.mjs';
import { json } from '../../lib/http.mjs';
import { resolveSchoolEntry, startSchoolEntry } from '../../services/school-entry-service.mjs';
import { studentSession } from '../../services/student-session-service.mjs';
import { requireStudentOrigin } from '../../lib/student-cookie.mjs';
export const routes = [
  route('POST', '/school-entry/resolve', async ({ request, body, ip }) => {
    requireStudentOrigin(request);
    await studentSession(request);
    return resolveSchoolEntry(await body(), ip);
  }),
  route('POST', '/school-entry/start', async ({ request, body, ip }) => {
    requireStudentOrigin(request);
    const { account } = await studentSession(request);
    const result = await startSchoolEntry(await body(), ip, account);
    return json(result.value, result.status);
  }),
];
