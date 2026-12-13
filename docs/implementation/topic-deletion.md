# Chorak va mavzu testlarini o'chirish

Savollar bazasi → Choraklar va fanlar bazasi ichida har bir mavzuda
`O'chirish` tugmasi bor. Tasdiqda mavzu nomi, savollar soni va avval tuzilgan
testlar/natijalar saqlanishi ko'rsatiladi. So'rov davomida qayta tasdiqlash
va oynani yopish bloklanadi. Foydalanuvchi matni React orqali escape qilinadi.

Shu bo'limda tanlangan chorakka tegishli saqlangan testlar ham mavjud test
kartalari va tasdiqlanadigan o'chirish amali bilan chiqariladi. Chorak
filtri testning libraryQuarters va composition.topics metadata nusxasini
o'qiydi; o'chirilgan manba mavzu mavjudligi talab qilinmaydi.

`DELETE /api/admin/topics/:id` JSON `{ version }` oladi. Router faqat maktab
adminiga ruxsat beradi; repository maktab egaligi va restore-lockni saqlaydi.
Versiya farqi 409, mavjud bo'lmagan yoki boshqa maktab mavzusi 404 qaytaradi.
Repository atomik yangilash orqali deleted markerini va yangi versiyani
yozadi, savollarni bo'shatadi. Marker parallel eski importning mavzuni
qayta yaratishiga yo'l qo'ymaydi. List/find o'chirilgan mavzuni yashiradi;
import va tahrir o'chirilgan qatorni rad etadi.

Saqlangan testlar, urinishlar va natijalar o'zgarmaydi. Avval olingan
zaxiradan tiklash mavjud owner/restore tekshiruvlari bilan mavzuni qayta
yozishi mumkin. Yangi zaxiraga o'chirilgan mavzu kiritilmaydi.
Frontend tanlov, savollar oynasi, import, prompt va tegishli qoralamani
tozalab ro'yxat/statistikani qayta yuklaydi. 404/409 holatida ham ro'yxat
yangilanadi; xato foydalanuvchiga ko'rsatiladi.

Tekshiruv: alohida lokal disk bazasida haqiqiy router orqali yaratish,
import, DELETE; 401/403/404; versiya va restore-lock 409; qayta import 404;
test/natija nusxalari saqlanishi hamda repository orqali zaxira yozuvini
qayta tiklash o'tdi. UI tugmasining React renderi va mavzu tanlash hodisasi
tekshirildi. Haqiqiy brauzerda vizual tekshiruv bajarilmadi.
