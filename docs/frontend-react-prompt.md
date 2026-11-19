# Boshqa AI'ga beriladigan prompt

Quyidagi matnni loyiha papkasiga kirish huquqi bor AI'ga yuboring:

```text
Ushbu loyihaning frontendini React.js'ga to'liq o'tkaz.
Avval AGENTS.md va docs/frontend-react-migration.md fayllarini to'liq o'qi.
docs/frontend-react-migration.md dagi rejani texnik topshiriq sifatida amalga oshir.

Backendga tegma: server/, server.mjs va netlify/functions/ fayllari o'zgarmasin.
Mavjud API, autentifikatsiya, Netlify Blobs, .env va bazadagi ma'lumotlarni saqla.
Hozirgi dizayn, barcha sahifalar va ishlaydigan funksiyalarni React'da saqlab qol.
Bu topshiriq React/JSX/Vite uchun zarur frontend qoidalari va build sozlamalarini
AGENTS.md hamda check skriptida moslashtirishga ruxsat beradi.
Backend, xavfsizlik, fayl chegaralari va sirlarni himoya qilish qoidalari saqlanadi.

Alohida migratsiya branchida bosqichma-bosqich bajar. Rejani qayta yozish yoki
faqat React karkasi bilan to'xtama. Har bosqichni tekshir va alohida commit qil.
Word importi, MathML, rasm Ctrl+Z/Y, Enter, fullscreen, yagona qoidabuzarlik
limiti, draft/tiklash, natijalar va eksport oqimlarini ayniqsa tekshir.
Eski saqlangan urinishlar va URL'lar bilan moslikni saqla.

Mening mavjud o'zgarishlarimni yo'qotma. Ishlab turgan bazaga sinov yozuvlari
yozma. tests/ yoki doimiy test/audit skriptlarini qayta yaratma.
GitHub'ga push, main'ga merge yoki deploy qilma — bular alohida topshiriq.

npm run check va npm run build o'tsin. Yakunda barcha qabul mezonlarini
tekshir, backend baseline bilan bir xil ekanini tasdiqla, hujjat va jurnalni
yangila. Qanday ishga tushirish va nimalar tekshirilganini aniq hisobot qil.
```
