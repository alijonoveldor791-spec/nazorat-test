# Natijalarni ommaviy o'chirish

Natijalar jadvalida har bir saqlangan natija va sahifadagi barcha natijalar
uchun checkbox bor. Filtrdagi barchasini tanlash mavjud sahifalangan API
orqali 200 tadan yig'adi. Natijasi yo'q, davom etayotgan yoki boshlamagan
ishtirokchilar tanlanmaydi. Tanlov sahifalar orasida saqlanadi; qidiruv,
test, sinf, holat yoki saralash almashsa tozalanadi. Eski filtr bo'yicha
kech kelgan tanlash so'rovi yangi filtr tanlovini almashtirmaydi.

Tasdiqda aniq tanlangan son va dastlabki besh o'quvchi ismi chiqadi.
Tasdiqlangandan keyin faqat shu IDlar o'chiriladi; keyin kelgan yangi
natijalar qo'shilmaydi. Jarayon davomida tasdiqlash/yopish bloklanadi,
bajarilish soni ko'rsatiladi. Bekor qilish serverga DELETE yubormaydi.

`delete-result-batch.js` bir vaqtda ko'pi bilan uchta mavjud
`DELETE /api/admin/results/:id` so'rovini yuboradi. Yangi ommaviy endpoint
yo'q: har natija uchun mavjud school ownership, rol, restore-lock, audit,
summary tozalash va resultDeleted markerlari saqlanadi. 401/403 kelganda
yangi so'rovlar to'xtaydi. Qisman xatoda faqat tasdiqlangan muvaffaqiyatlar
tanlovdan olinadi, qolganlari qayta urinishga qoladi. 404 muvaffaqiyat deb
hisoblanmaydi. Ro'yxat, statistika va katalog qayta yuklanadi.

Tekshiruvlar alohida lokal disk bazasida bajarildi: haqiqiy router va
batch yordamchisi orqali ikki natija o'chirildi; boshqa maktab 404,
ruxsatsiz 401, bosh admin 403 va restore-lock bilan bloklash tekshirildi.
Summary yo'qolishi, attempt.resultDeleted, eski submission bilan natijani
qayta yaratishni rad etish va testning saqlanishi tekshirildi.
Parallelizm, virtual qatorni tashlash, dublikat ID, qisman xato, retry va
sessiya bekor bo'lganda to'xtash o'tdi. React renderida checkboxlar,
natijasiz qatorning disabled holati, ismni escape qilish va tasdiqqa
faqat tanlangan natijalar berilishi tekshirildi. Haqiqiy brauzerda vizual
tekshiruv bajarilmadi; foydalanuvchining haqiqiy natijalari o'chirilmadi.
