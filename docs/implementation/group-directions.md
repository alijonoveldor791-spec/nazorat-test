# Guruh yo'nalishlari katalogi

Guruh formasidagi `Mavjud guruh` tanlovida faqat shu maktabning guruhlari
nomi, yo'nalishi va o'quvchi soni bilan ko'rsatiladi. Tanlash mavjud
guruhning nom/yo'nalish/rosterini ochadi; saqlash uning IDsi uchun PUT
yuboradi. `Yangi guruh yaratish` tahrirlash IDsi va oldingi roster/nomni
tozalaydi. Testda mavjud guruhga PUT yuborilishi va o'quvchi ID/kodlari
saqlanishi, yangi forma hamda sinflarning tanlovga kirmasligi tekshirildi.

Guruh yaratish/tahrirlashda yo'nalish endi tanlov ro'yxatidan olinadi.
Kerakli nom bo'lmasa `Yangi yo'nalish qo'shish` bilan shu oynaning o'zida
kiritiladi, saqlanadi va avtomatik tanlanadi. Guruh nomi va roster kiritish
avvalgidek qoladi. Sinf uchun yo'nalish so'ralmaydi. Yo'nalish qo'shilayotgan
paytda oynani yopish, tur almashtirish va guruhni saqlash bloklanadi;
yangi nom kiritishdan voz kechish alohida tugma bilan bajariladi.

## Qatlamlar va ma'lumotlar

- `GET /api/admin/directions`: faqat shu maktabning katalogi hamda eski
  guruh va testlarda uchraydigan yo'nalishlar. Javob: `{ id, name }`
  obyektlari ro'yxati; saqlangan qatorlarda schoolId va createdAt ham bor.
- `POST /api/admin/directions`: `{ name }`; 1-100 belgili nom. Bir xil
  normallashtirilgan nom qayta yuborilsa mavjud qator qaytadi.
- `direction-service` ro'yxatni birlashtiradi va ro'yxatdan o'tkazadi;
  `directions-repo` faqat `school-directions` omboriga yozadi.
- Qator: `{ id, schoolId, name, createdAt }`. ID maktab va normallashtirilgan
  nom SHA-256 hashidan olinadi. Atomik create parallel bir xil so'rovlar
  dublikat yozuv yaratishiga yo'l qo'ymaydi.
- Ombor school-scoped: egalik, restore-lock va admin audit oqimi saqlangan.
  Public API yo'nalish katalogini yoki o'quvchi ro'yxatini chiqarmaydi.

Katta-kichik harf, apostrof, ortiqcha bo'shliq va tire variantlari bir xil
solishtiriladi. Serverdagi direction-name va brauzerdagi direction-options
bir xil qoidani qo'llaydi. Nomdagi fanlar tartibi almashtirilmaydi.

## Eski ma'lumotlar va bog'lanishlar

Guruh/testdagi `direction` matn maydoni saqlanadi; majburiy directionId
migratsiyasi yo'q. Eski guruh va test nomlari o'qishda katalogga qo'shiladi,
eski IDlar, roster va test biriktirishlari almashtirilmaydi. Guruhni saqlash
yoki o'chirishda uning yo'nalishi katalogga yoziladi. Shuning uchun oxirgi
guruh o'chirilganda ham yo'nalish yo'qolmaydi. Yangi guruh katalogdagi nomni
oladi; eski guruhni shu yo'nalishda tahrirlash uning asl matnini saqlaydi.

Test muharriri katalogni yuklaydi; sinf/guruh filtri va testni qo'shimcha
biriktirish normallashtirilgan yo'nalish bilan ishlaydi. Boshqa yo'nalishga
mos bo'lmagan guruh rad etiladi. Biriktirilgan testli guruhning yo'nalishini
mazmunan almashtirishga eski cheklov saqlanadi.

## Zaxira va tekshiruvlar

3-format zaxiraga ixtiyoriy `directions` bo'limi qo'shilgan. Preview,
egalik/ID validatsiyasi, qo'shilgan/yangilangan hisoblar, protected backup,
restore kategoriyalari va current fingerprint katalogni ham qamraydi.
Katalogi yo'q eski 2/3-format zaxiralar qabul qilinadi; guruh/testlardan
yo'nalishlar avvalgidek aniqlanadi. Restore mavjud katalogga qo'shadi,
unda yo'q yo'nalishlarni avtomatik o'chirmaydi.

Alohida lokal bazada router orqali parallel dublikat qo'shish, 401/403/404,
maktablar izolyatsiyasi, guruh yaratish/roster, eski guruhni tahrirlash,
test biriktirish, oxirgi guruhni o'chirganda katalog saqlanishi tekshirildi.
Restore-lock 409, eski backup preview, yangi backup preview/apply, noto'g'ri
egalik va katalog o'zgarganda eski preview 409 tekshirildi. React renderida
mavjud tanlov, yangi nom, Enter, busy holati, dublikat variantni yo'qotish
va HTML escape o'tdi. Haqiqiy brauzerda vizual tekshiruv bajarilmadi;
foydalanuvchi ma'lumotlarida yozuvchi sinov bajarilmadi.
