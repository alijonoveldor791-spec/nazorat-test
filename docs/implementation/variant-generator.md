# Word variantlari generatori va Excel kaliti

Savollar bazasi -> Saqlangan testlar -> Variantlar generatori.
1-30 ta variant kiritiladi. Mavzu testlari har variant uchun kvota bo'yicha
bazadan qayta tanlanadi; oddiy testlarda savol/variant tartibi aralashtiriladi.
Bir paket ichida bir xil savol/options/answer tartibi qabul qilinmaydi.
Yetarli turli variant bo'lmasa 409; paket katta bo'lsa sonni kamaytirish so'raladi.

POST /api/admin/tests/:id/variants: mavjud admin ruxsati, maktab egaligi va
Word hamda kalit eksport ruxsatlari tekshiriladi. Public endpoint o'zgarmadi.
Server bazaga variant yoki urinish yozmaydi. Javob no-store ZIP:
variant-1.docx ... variant-N.docx va javoblar-kaliti.xlsx.
Excel: qatorlarda variantlar, ustunlarda savol raqamlari; hujayralar A-F.
Kalitlar Word uchun ishlatilgan o'sha savol snapshotidan yaratiladi.
UI tayyor ZIP va shu paketdan ajratilgan Excelni alohida yuklaydi.
Qayta generatsiya eski download holatini tozalaydi; oynani yopish so'rovni bekor qiladi.

Chegaralar: 1-30 variant, 4 MB jami Word va 4.5 MB ZIP. Turli tarkib
kafolatlanmaydi: barcha savollar tanlansa tartib bilan farqlanadi.

Tekshiruv: xotiradagi izolyatsiyalangan fixture, 5 ta Word, 5 ta noyob
variant, har bir savolning Excel harfi va Word tartibining aniq mosligi,
kvotalar, 31 variantga rad va boshqa maktabga rad. check/build o'tdi.
Brauzerda to'liq generator bosish oqimi alohida tekshirilmagan.
