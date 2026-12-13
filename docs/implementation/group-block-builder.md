> 2026-12-09: Ushbu modul olib tashlangan. Quyidagi matn tarixiy loyiha tavsifi; endpointlar endi mavjud emas.

# Yuklangan testlardan sinf/guruhlar uchun blok test yig'ish

`Testlar` sahifasidagi `Blok test yig'ish` tugmasi Savollar bazasining shu
bo'limini ochadi. Asosiy jarayon: oddiy testlarni yuklab saqlash → fan →
shu fandagi testlar → savol miqdori → sinf/guruh → preview → saqlash.
Testni qayta yuklash shart emas. Tanlangan testning savol soni qo'yiladi,
o'qituvchi miqdorni o'zgartirishi mumkin. Fanlar mavjud testlardan olinadi.
Mavzu bazalari va ularga fayl yuklash qo'shimcha manba sifatida qoladi.
Odatiy rejim oddiy blok: `Fan` bo'limlari, har javobga bir ball; DTM alohida
tanlanadi. Sinflar, bir yo'nalishdagi guruhlar yoki ikkalasi belgilanadi.
Faqat sinflar uchun yo'nalish kerak emas; guruhlarda yo'nalish tekshiriladi.
Saqlangan test nofaol; mavjud `Onlayn berish` oqimi orqali faollashtiriladi.
Faollashtirish oynasi avval biriktirilgan guruh va testning vaqt/aralashtirish
sozlamalarini oladi. Server mavjud sozlamalar bilan birlashtirib DTM rejimini
saqlaydi, blok tarkibini qayta tekshiradi va oldingi guruhlarni saqlaydi.

## Import va manbalar

Word `.docx` va mavjud konvertor sozlangan `.doc` previewi multipart orqali
`/api/admin/tests/preview`ga yuboriladi. Aiken `.txt` matni ham shu endpointda
server parseri orqali tekshiriladi; brauzer Aikenni parse qilmaydi.
Preview savollari, variantlar, javoblar va ogohlantirishlar tekshirilgach,
`POST /api/admin/block/banks` ularni mavjud school-topics modeliga yozadi.
Bo'limsiz fayl uchun fan tanlanadi; Word fan bo'limlari fan/tur bo'yicha
alohida bazalarga ajratiladi. Mutaxassislik va majburiy matematika aralashmaydi.

Upload requestId, maktab, fan va bo'lim turidan deterministik ID olinadi.
Barcha savollar va guruh ichidagi javob ziddiyatlari yozishdan oldin
tekshiriladi. Qisman yozuv yoki aloqa xatosidan keyin ayni so'rovni qaytarish
mavjud bazalarni takrorlamaydi. Yangi metama'lumot `blockSectionType` ixtiyoriy
va zaxira validatorida saqlanadi; eski mavzu yozuvlari o'zgarmaydi.

`GET /api/admin/block/sources?kind=test&testType=ordinary` shu maktabning
oddiy testlarini fan bo'yicha qaytaradi; yig'ilgan bloklar va umumiy bank
nusxalari bu tanlovga kirmaydi. `kind=topic` mavzu bazalarini, parametrsiz
chaqirish eski umumiy katalogni qaytaradi. Javobga savollar yoki
javob kalitlari kiritilmaydi. Umumiy pullik bank nusxalari manba bo'lmaydi.

## Yig'ish va saqlash

`POST /api/admin/block/compose` 2-8 bo'limni, har bo'limdagi 1-20 manba va
kvotalarni oladi. Jami 200 tagacha savol. Mavjud topic-sampler aniq
dublikatlarni bo'limlar orasida ham chiqaradi va manba kvotalarini saqlaydi.
Savollar yetishmasa yoki bir savolga zid javoblar bo'lsa xato qaytadi.
Bo'lim tartibi saqlanadi; savollar bo'lim ichida tasodifiy tanlanadi.
DTM rejimida scoringPolicy 30+30+10+10+10 va 189 ballni tekshiradi.
Oddiy blokda har to'g'ri javobga bir ball beriladi.

Preview serverdagi school-block-drafts omborida maktabga bog'lanadi:
id, schoolId, questions, mode, manbalar/content hashlar, createdAt, expiresAt.
Amal muddati bir soat; yangi preview tuzilganda eskirganlari va oxirgi
20 previewdan ortig'i tozalanadi. Draftlar school-scoped, restore-lock bilan
himoyalangan va backupga kiritilmaydi.

`POST /api/admin/block/save` draftId, nom, ixtiyoriy yo'nalish, sinf/guruhlar va
sozlamalarni oladi. Savollar server previewidan olinadi; klient yuborgan
savol/javobga ishonilmaydi. Maktab egaligi, guruh turi, yo'nalish va manba
content hashlari qayta tekshiriladi. Faqat sinflarda direction bo'sh saqlanadi,
fan nomlari snapshotdan olinadi. Yangi testning IDsi preview IDsi;
parallel/retry saqlash ayni testni qaytaradi, boshqa sozlamali retry 409.
Savollar snapshoti testda qoladi: keyingi baza tahriri/o'chirilishi unga
ta'sir qilmaydi. Testlar, urinishlar, DTM baholash va natija shartnomalari
mavjud oqimdan foydalanadi. Eski zaxiralar mos; yangi banklar va bloklar
oddiy topics/tests bo'limlari bilan tiklanadi.

## Lokal dalillar

Alohida disk bazalarida haqiqiy router bilan Aiken va DOCX preview/import,
ko'p fanli upload, retry, o'z saqlangan testidan manba olish, DTM 90/189,
oddiy blok, global dublikatlarni chiqarish va ikki guruhga saqlash tekshirildi.
Mutaxassislik/majburiy matematika ajratilishi, noto'g'ri yo'nalish, 401/403/404,
umumiy bank cheklovi, parallel save idempotentligi, qalbaki klient savollarini
e'tiborsiz qoldirish, manba o'zgarishida 409, expiry va restore-lock tekshirildi.
Blok test/bank turining backup preview/apply oqimi o'tdi. React renderida
manba turi/fan filtri, guruh checkboxlari, escape va upload/DTM boshqaruvlari
tekshirildi. Haqiqiy brauzerda vizual tekshiruv bajarilmadi; foydalanuvchining
haqiqiy ma'lumotlarida yozuvchi sinov bajarilmadi.
Qo'shimcha lokal publish sinovida test kodi faollashdi, DTM/189 ball,
180 daqiqa va ikki guruhga biriktirish saqlandi. UI oldindan biriktirilgan
guruhni tanlashi va saqlangan sozlamalarni ko'rsatishi tekshirildi.

Testlardan boshlanadigan oqim: haqiqiy ordinary test preview/save → fan va
test katalogi → blok → sinfga yo'nalishsiz saqlash/faollashtirish o'tdi.
Guruh/aralash auditoriya, maktab egaligi, idempotentlik va backup tekshirildi.
React renderida oddiy testlar uchun query, dinamik fan/test filtri, test
savol sonini qo'yish, sinf/guruh tanlovi va oddiy Fan sarlavhalari tekshirildi.
