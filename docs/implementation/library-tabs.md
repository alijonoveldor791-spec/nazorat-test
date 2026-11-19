# Savollar bazasining ixcham tabli interfeysi

2026-11-19: foydalanuvchi yuborgan texnik topshiriq mavjud route va APIga moslandi.
/oqituvchi/savollar-bazasi?tab=tests|quarters|bank; quarter=0..4.
Parametrlar boshqa query qiymatlarini saqlaydi. Default: tests; chorak defaulti
birinchi bo'sh bo'lmagan chorak. Refresh va history router bilan ishlaydi.

5 KPI, mobilda 2/planshetda 3/desktopda 5 ustun, faol testga yashil aksent.
Chorak pillari, bo'sh chorak va yangi mavzu amali; avvalgi mavzu filtrlari,
import, tanlash/kvota, qoralama generatori chorak tabida qolgan.
Saqlangan testlarda kod clipboard/toast, mavzu pillari, status sonlari,
4/10/20 pagination va qidiruvni tozalash bor.
Amallar: Variantlar, Onlayn berish, Yuklab olish (Word/PDF/kalit),
Boshqa amallar (ulashish/o'chirish). Mavjud delete tasdiqlash modali saqlangan.
Menyu tashqariga bosish va Escape bilan yopiladi; Escape fokusni qaytaradi.

Loyihaga moslashtirish: 95% kenglik, yumshoq light va dark mavzular saqlandi.
Yangi Tailwind/framework yoki backend qo'shilmadi. Tarif sahifasi mavjud
bo'lmagani uchun ishlamaydigan Tariflarni ko'rish havolasi qo'shilmadi;
yopiq bankda bosh adminga murojaat ko'rsatiladi. Tablar allaqachon yuklangan
ma'lumotni ochadi; haqiqiy yuklanishda skeleton chiqadi.

Tekshiruv: Chrome UI mock API bilan tabs/query refresh, bo'sh chorak,
clipboard, qidiruv/reset, Escape va 375/768/1280 overflow yo'qligi,
pageerror=0. Bu real backend CRUD sinovi deb hisoblanmaydi; oldingi amallar
mavjud handlerlarga ulangan. Production/lokal bazaga sinov yozuvi kiritilmadi.
npm run check va npm run build o'tdi.

## Fan tanlash va barcha choraklar

Mavjud fanlar topics/tests metadatasidan takrorsiz olinadi; yangi mavzuda fan
tanlanadi yoki yangi nom kiritiladi. Birinchi mavzu saqlanganda yangi fan
keyingi ro'yxatlarda chiqadi. Nom registr/probel bo'yicha mavjud fanga moslansa
uning asl yozilishi yuboriladi. Saqlangan testlar va mavzular fan bo'yicha
filtrlanadi. quarter=all barcha choraklarni ochadi; tanlov refreshda saqlanadi.
Turli choraklardan bir sinf/fan mavzularini tanlash saqlangan. UI mock Chrome
sinovida mavjud/yangi fan, ikki chorak mavzusini birga tanlash, qoralama
tugmasi faolligi va all-query refresh tekshirildi. check/build o'tdi.

Fan tanlovi endi sahifaning yuqorisida Baza fani ro'yxatida turadi; subject=
URL parametri bilan refresh va tablar orasida saqlanadi. Fan ichida yangi
mavzu ochilganda fan oldindan to'ldiriladi. Chorak statistika va umumiy bank
ham shu fan bo'yicha saralanadi. Chrome UI mock: subject URL/refresh va
mavzu modaliga tanlangan fan avtomatik uzatilishi tekshirildi.
