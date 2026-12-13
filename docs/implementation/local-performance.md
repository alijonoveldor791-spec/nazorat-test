# Lokal tezlik (2026-12-10)

Aniqlangan sabablar va yechimlar:

- Frontend ro'yxatlarni 50 tadan ketma-ket yuklagan. Server esa har so'rovda to'liq ro'yxatni o'qib, keyin kesgan. Eski massiv shartnomasi bilan bitta so'rov ishlatiladi. Aniq `page` so'rovlari saqlangan; natijalar jadvalidagi server sahifalashi o'zgarmaydi.
- `listTests` har bir test uchun butun maktab kodlar registrini o'qigan. `testCodesFor` registrni bir marta o'qiydi, yetishmagan kodlarni bitta CAS yangilashda yaratadi. Rol, maktab egaligi va kod holati tekshiruvlari saqlangan.
- Dashboard har natija uchun vaqt zonali formatlagich yaratgan. Endi bitta `Intl.DateTimeFormat` ishlatiladi.
- Lokal statik server siqish va qayta tekshirishsiz to'liq fayl yuborgan. `static-response.mjs` ETag/304, HEAD va gzip beradi; xotira keshi 16 MiB bilan cheklangan. Fayl versiyasi size/mtime orqali tekshiriladi; `no-cache` brauzerga server bilan qayta tekshirishni buyuradi. API keshlanmaydi.
- `PORT` ixtiyoriy, standart 3000; ajratilgan tekshiruv 3100 da bajarildi.
- Oldindan bekor qilingan API signali endi ichki AbortControllerga ham o'tadi.

Tekshiruvlar yangi tests/ yoki audit skripti yaratmasdan vaqtinchalik Node stdin orqali bajarildi:

| O'lchov | Oldin | Keyin |
| --- | ---: | ---: |
| 200 test registrini o'qish, xotira omborida | 200 o'qish / 201 ms | 1 o'qish / 15 ms |
| 5000 sanani Tashkent vaqtida formatlash | 496 ms | 10 ms |
| Asosiy JS HTTP hajmi | 300651 bayt | 88681 bayt gzip |

Bu alohida amallar o'lchovi; to'liq sahifaning brauzerda ishlash vaqtiga teng emas.
Kod qiymatlari va holatlari oldingi yo'l bilan bir xil chiqdi. Boshqa maktabga kirish 404, public kontekstda kodlar yo'q. 200 elementli ro'yxat bitta frontend so'rovida olindi.
`npm run dev` alohida `.local/performance-data` omborida ishga tushirildi. To'qqizta sahifa HTTP 200 berdi. Admin tests/topics/results tokensiz 401 berdi. ETag 304, HEAD, gzip;q=0 va oldindan bekor qilingan so'rov tekshirildi.
`npm run check` va `npm run build` bajarildi. Brauzerda parol bilan kirib to'liq foydalanuvchi oqimi bu tekshiruvda bajarilmadi.
