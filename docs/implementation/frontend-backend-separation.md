# Frontend va backend papkalarini ajratish

2026-11-19: foydalanuvchi topshirig'i bilan server/ -> backend/,
server.mjs -> backend/server.mjs, netlify/functions/ -> backend/functions/.
Backendning ichki routes/services/repositories/lib/migrations qatlamlari saqlandi.
React frontend/ ichida; brauzerga faqat public/ tarqatiladi.
public CSS/assets/vendor va app/ frontend resurslari, backend manbalari emas.

Aloqa: frontend/lib/api.js va mavjud fayl eksport so'rovlari /api/* ga.
Lokal 3000-port server API va statik public fayllarini taqdim etadi.
Netlify API redirect / .netlify/functions/api shartnomasi o'zgarmadi;
functions joylashuvi netlify.toml ichida backend/functions qilib yangilandi.

Buyruqlar: npm run build, npm run dev (yoki npm start).
Kuzatuv: npm run dev:frontend va npm run dev:backend.
.env, .local/development-data va snapshotlar ko'chirilmadi, reset qilinmadi.
Rootdagi package.json/lock ikkala qatlamning paketlarini boshqaradi.

Check backend qatlamlari va frontenddan backend importini taqiqlashni saqlaydi.
Tekshiruv: check/build, 500 backend/script import havolasi, Netlify API va
backup modullarini import, frontend HTML/bundle 200, GET /api/classes 200,
tokensiz /api/admin/session 401. Lokal server yangi kirish nuqtasi bilan ochildi.
Deploy/push qilinmadi. Bu papka o'zgarishi oldingi backend byte-baseline'ini
almashtiradi; avvalgi migratsiya hisobotlari tarixiy holatni tasvirlaydi.
