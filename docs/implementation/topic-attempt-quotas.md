# Har urinish uchun mavzu kvotalari

2026-11-19: foydalanuvchi so'roviga ko'ra composition.topics mavjud maktab
testlari har yangi urinishda mavzu bazasidan belgilangan count miqdorini oladi.
Server sampleTopics orqali arxivlangan savollarni chiqaradi, mavzulararo
aniq dublikatlarni kvotalarni buzmasdan taqsimlaydi va tartibni aralashtiradi.
Mavzu yo'qolgan yoki savol yetishmagan bo'lsa kvota kamaytirilmaydi: 409 qaytadi.

Urinishdagi savollar/javoblar avvalgidek serverda snapshot saqlanadi. Faol
urinishni qayta ochish va resume qayta tanlamaydi. Eski boshlangan urinishlar,
composition bo'lmagan va shared testlar avvalgi oqimda qoladi. Savol kalitlari
public responsega qo'shilmadi. Analitika dinamik mavzu testlarida matn/variant
mosligidan foydalanadi, tasodifiy indekslarni boshqa savolga bog'lamaydi.

Tekshiruv: faqat alohida xotira omborida 20 urinish; 10+10+10 kvota,
30 ta noyob savol, turli tartiblar, boshqa maktabga rad, savol yetishmasligiga
rad va eski oddiy test mosligi. npm run check va npm run build o'tdi.
Mavjud development-data yoki production bazasiga sinov yozuvi yozilmadi.

Barcha mavjud savollar tanlansa tarkib bir xil bo'ladi; faqat tartib o'zgaradi.
Tasodifiy tanlash ikki o'quvchiga mutlaqo boshqa tarkibni kafolatlamaydi.
