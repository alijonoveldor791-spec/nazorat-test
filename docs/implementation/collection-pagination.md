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
