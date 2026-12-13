# Internetda sahifa yuklanishi (2026-12-10)

Foydalanuvchi `/oqituvchi/savollar-bazasi` oq ekran/yuklanishda qolishini bildirdi. Lokal va ngrok HTTP tekshiruvlarida HTML/main.js 200 qaytdi. Dastlabki brauzer urinishida `ERR_CONNECTION_CLOSED` ko'rindi; keyingi urinishda sahifa ochilib, sessiyasiz foydalanuvchi kirishga yo'naltirildi. Foydalanuvchining aynan o'sha brauzeridagi xato steki olinmagan.

Yuklashdagi aniqlangan kamchiliklar:

- HTML `/css/styles.css` orqali 35 ta CSS importini alohida so'ragan. Vite endi shu manbalarni `/app/styles.css` ga birlashtiradi: 76 KB, gzip taxminan 14 KB. Barcha HTML sahifalar bitta tayyor uslubga ulanadi. Manba CSS fayllar saqlangan.
- Builddagi `emptyOutDir` eski hashli chunklarni o'chirgan. Ochiq tab keyingi navigatsiyada shu faylni so'rashi mumkin. Endi eski chunklar saqlanadi. Build vaqtida statik fayllarni yig'ishtirish bajarilmaydi; uzoq ishlaydigan serverda eski artefaktlar diskda to'planishi mumkin.
- `PageErrorBoundary` route modulini olish yoki render xatosida oq ekran o'rniga o'zbekcha xabar va `Qayta ochish` beradi. Avtomatik reload qo'shilmagan.
- Build tekshiruvi yagona `styles.css` mavjudligini va unda `@import` qolmaganini ham tekshiradi.

Lokal headless Edge orqali haqiqiy internet URL va yig'ilgan resurslar bilan tekshirildi. Faqat API javoblari sun'iy session/topic/test fixtures bilan almashtirildi; haqiqiy hisob/parol va bazaga yozish ishlatilmadi. Savollar bazasi test/mavzu bilan ochildi, JS xatosi yo'q, CSS so'rovi 1 ta. Route JS so'rovi ataylab uzilganda xabar va qayta ochish tugmasi chiqdi. Bu foydalanuvchining haqiqiy hisobidagi barcha ma'lumotlarni tekshirishga teng emas.

`npm run check` va `npm run build` o'tdi. Git muallifi avval sozlanmaganligi sababli yangi identifikator taxmin qilinmadi.
