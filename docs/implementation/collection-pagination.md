# Katta ro'yxatlar va qoidabuzarlik soni

Natijalar jadvalida alohida Qoidabuzarliklar ustuni: violationCount marta.
Tafsilotdagi mavjud hisob saqlanadi; o'quvchi natijasida ham son ko'rsatiladi.

Umumiy PaginatedCollection faqat sahifadagi elementlarni render qiladi;
10/20/50, Oldingi/Keyingi, jami va sahifa soni. Ro'yxat o'zgarsa sahifa 1 ga qaytadi.
Mavzular, testlar, sinflar, maktab kartalari/obunalar, umumiy bank/moderatsiya,
bank siyosatlari, savol tahlili, natija tafsiloti va qoralama preview ulandi.
Saqlangan testlar va natijalar avvalgi pagination oqimlarini saqlaydi.

Muhim cheklov: bu bosqich client render pagination. Natijalar server pagination
ishlatadi, ammo boshqa ayrim APIlar hamon barcha metadata yozuvlarini yuboradi.
Katta hajmdagi backend o'qish va network yukini to'liq hal qilish uchun cursorli
repository indekslari va tegishli server API/hook migratsiyasi hali kerak.
Roster kodlari, statistik jadvallar va ayrim ichki modal ro'yxatlari ham
keyingi inventar/tekshiruvni talab qiladi. Topshiriqning barcha kolleksiyalarni
serverdan sahifalab olish qismi yakunlangan deb hisoblanmaydi.

Tekshiruv: npm run check/build; Chrome mock API bilan 25 mavzu 10/10/5,
sahifa almashishi, pageerror=0. Real bazaga sinov yozuvi kiritilmadi.

## API sahifalari (keyingi bosqich)

backend/lib/collection-page.mjs ruxsatdan keyin page/pageSize so'rovlarini
items/total/pages javobiga aylantiradi (1-100). page yo'q bo'lsa eski massiv
shartnomasi o'zgarmaydi. Topics/tests/classes/shared-tests/backup-archives,
super-admin schools/shared-tests/bank-policies va public classes/tests qamralgan.
Frontend API klienti admin/super-admin kolleksiyalarini 50 tadan ketma-ket
oladi, event loopga navbat beradi va eski UI uchun jamlaydi. Abort signal
va noto'g'ri sahifa javobini tekshirish bor. Natijalarning avvalgi server
pagination oqimiga tegilmagan.

Tekshiruv: 125 yozuv 3 so'rovga bo'lindi; eski massiv mosligi va xato page
validatsiyasi, check/build va Chrome mock regressiya o'tdi. Lokal server
qayta ochildi. Bazaga test yozuvi yo'q.

Cheklov: frontend hanuz yakunda barcha metadata sahifalarini xotirada jamlaydi,
backend xizmatlari esa ro'yxatni o'qib keyin bo'ladi. Faqat ko'rinadigan
sahifani olish va repository cursor/index ishlashi hali yakunlanmagan.
Bu barcha katta hajm muammolari hal bo'ldi degani emas.
