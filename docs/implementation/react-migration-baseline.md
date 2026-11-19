# React migratsiyasi boshlang'ich holati

- Branch: `migration/react-frontend`.
- Baseline HEAD: `9db3663f9a7eeaf3da1ba302803ecbd8375335f0`.
- Ish boshlaganda Git ishchi daraxti toza edi.
- Backend SHA-256 ro'yxati `.local/react-migration/backend-baseline.sha256` ichida.
- 16 HTML kirishi: `/`, `/teacher.html`, `/test-kirish`, `/eski-testlar`,
  `/test`, `/natija`, `/oqituvchi`, `/oqituvchi/kirish`, `/oqituvchi/sinflar`,
  `/oqituvchi/testlar`, `/oqituvchi/test-tahrir`, `/oqituvchi/natijalar`,
  `/oqituvchi/savollar-bazasi`, `/oqituvchi/sozlamalar`, `/bosh-admin`,
  `/bosh-admin/umumiy-bank`. `.html`, index va slash aliaslari saqlanadi.

## API va holat shartnomasi

`core/api.js` barcha so'rovlarni `/api/` ga yuboradi; ApiError, timeout,
Authorization Bearer va server logout saqlanadi. Admin `/api/admin/`, bosh
admin `/api/super-admin/`, o'quvchi school-entry va attempts endpointlaridan
foydalanadi. API chaqiruvlarining qatorli inventari `.local/react-migration/api-inventory.txt`.

- Sessiya: sessionStorage `nazorat-token`; logout server sessiyasini bekor qiladi.
- Draft: localStorage `nazorat-attempt-v2`; answers, draftVersion, dirty,
  attemptToken, deadline, pendingSubmit va qoidabuzarlik navbati saqlanadi.
- Natija: `nazorat-result-v2`; localStorage va sessionStorage fallback mosligi.
- Qurilma: `nazorat-browser-key`; Web Locks `nazorat-<key>` va
  `nazorat-lease-<key>` fallback egalik tekshiruvi.
- Tema: `nazorat-theme`; mavjud string va JSON string formatlarini o'qiydi.

## Ko'chiriladigan amallar

- Kirish: kodni yechish, sinf/ism tanlash, eski urinish, fullscreen va start.
- Imtihon: server taymeri, answers/version draft, tiklash, oyna egaligi,
  fullscreen/fokus/skrinshot himoyasi, navbat/retry va idempotent submit.
- Admin: login/rol/logout; maktab, obuna va admin; sinf/roster CRUD;
  test CRUD, kod, nusxa, biriktirish va eksport; sozlamalar/backup.
- Bank: fan/mavzu/chorak/kvota, tanlash, import, tahrir, eksport.
- Muharrir: server Word preview, bo'limlar, variantlar, javob, boy HTML,
  MathML, rasm o'lchami, undo/redo, Enter, qayta saqlash.
- Natijalar: filtr/pagination/statistika, tafsilot/tahlil, ishtirok/fan
  ballari, o'chirish, XLSX/Word va print.

Boshlang'ich check/build o'tdi; o'sha build faqat check edi. Sinov yozuvlari
faqat `.local/react-migration/isolated-data` yangi omborida yaratiladi.
