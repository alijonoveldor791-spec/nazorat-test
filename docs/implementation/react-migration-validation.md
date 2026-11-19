# React migratsiyasi tekshiruv dalillari

2026-11-19. Branch: migration/react-frontend. Sinovlar faqat yangi
`.local/react-migration/isolated-data` disk ombori bilan localhost:3000 da.
Production, development-data va snapshot yozuvlari ishlatilmadi.

## Bajarilgan tekshiruvlar

- React 19.3.1, React DOM 19.3.1, Router 7.18.6, Vite 8.3.8 aniq locklandi.
- Vite/React/Router rasmiy installation hujjatlari bilan Node talabi tekshirildi.
- 16 HTML kirishi bir /app/main.js bundle ishlatadi; sahifalar lazy chunk.
- Chrome: landing/index, kodli kirish/query, eski testlar, ikkala login,
  ruxsatsiz admin/test/natija redirectlari; pageerror yo'q.
- Umumiy UI: password visibility, modal focus trap/return, Escape, SPA
  hujjati saqlanishi va title, 390/768/1280 light/dark overflow tekshiruvi.
- Haqiqiy API bilan admin login, sinf CRUD, backup download, restore
  preview/apply, school-admin super-admin endpointida 403, logout tokeni 401.
- Savollar bazasi: mavzu yaratish, DOCX preview/import, mavzu tanlash,
  chorak qoralamasi tuzish/saqlash va chorak filtri.
- Word muharriri: samples/word-import-sample.docx preview, asl MathML,
  jadval/rasm/variant, answer=1, rasm 240px, Ctrl+Z/Y, Enter submit qilmasligi,
  fayl tanlovi, saqlash va qayta ochish. Saqlangan HTMLda data-editor,
  SVG yoki MathJax wrapper yo'q.
- O'quvchi: kodli kirish -> start -> /test (hujjat qayta yuklanmadi),
  javob -> draftVersion=1 -> refresh -> javob tiklandi -> submit -> natija.
- Natijalar: tafsilot oynasi, haqiqiy XLSX/CSV/Word downloadlari; print
  jadvali va window.print chaqiruvi (fizik printer sinovi emas).
- npm run check va npm run build o'tdi. Bundle/chunk/CSS manifest tekshiriladi.

Bir martalik browser skriptlari va dalillar faqat Gitdan chiqarilgan
`.local/react-migration/` ichida. UI tekshiruvlarida mock API ishlatilmadi.

## Hali tasdiqlanmagan mezonlar

- Umumiy bank review/policy/kvota va barcha eksport amallari.
- 90 savol/5 bo'limli DTM DOCX preview/save o'tdi; 189 ball bilan yakunlash sinovi qolgan.
- Boshqa savol tahriri bilan image-history regressiyasi.
- Ikkinchi oyna, fullscreen rad etilishi/yo'qolishi, screenshot, offline/retry,
  tez answers/version almashishi va muddatdan keyingi baholash regressiyalari.
- Eski saqlangan haqiqiy urinishni davom ettirish; storage yordamchisi
  asl holatda ko'chirilgan, ammo bu alohida runtime sinovi o'rnini bosmaydi.
- Natijalar filtr/pagination/statistika/fan ballari va o'chirishning to'liq matriksi.
- Eski public/js runtime olib tashlandi; frontend va HTML/CSS iste'molchilarida havola qolmagan.

Migratsiya yakuniy qabuldan o'tgan deb hisoblanmaydi.
