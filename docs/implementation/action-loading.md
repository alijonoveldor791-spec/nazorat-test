# Tugmalarning kutish holati (2026-12-10)

`ActionButton` va `usePendingAction` Promise qaytargan amallar davomida aylanuvchi belgi, amal matni va `aria-busy` beradi. Ref qulfi bir render oralig'idagi takror chaqiruvni ham bloklaydi. Xato yoki muvaffaqiyatdan keyin qulf ochiladi; sahifa yopilsa kechikkan state yangilanmaydi. Kutilmagan xato mavjud toast orqali ko'rsatiladi.

`ConfirmDialog` endi `loading` tashqaridan berilmaganida ham `onConfirm` tugashini kutadi. O'chirishda `O'chirilmoqda...`, tiklashda `Tiklanmoqda...` va boshqa amallarda tegishli matn chiqadi. Kutishda tasdiqlash, bekor qilish, X, Escape va fon orqali yopish bloklanadi. `loadingLabel` bilan matnni alohida belgilash mumkin.

Testlar, sinflar, natijalar, savollar bazasi va superadmin tasdiqlashlari umumiy dialogdan foydalanadi. 48 ta asinxron tugma yangilash, tafsilot olish, nusxa yaratish, kod holati, eksport, Word/zaxira yuklash, qoralama yaratish/saqlash va chiqishda yangi komponentdan foydalanadi. Amallar menyusi loading tugmasi bosilganida yopilib, indikatorni yashirib qo'ymaydi.

Mavzu yaratish, onlayn faollashtirish va sinf biriktirish formalarida ham pending holati bor; formadan tashqaridagi submit tugmasi shu holatga ulanadi. Submit hodisasi takror kelganda ham `preventDefault` bajariladi: qulf sababli sahifa tasodifan yangilanmaydi. Maktab kartasining saqlash tugmalari mavjud busy holatidan foydalanadi.

Brauzer tekshiruvi headless Edge orqali lokal `localhost:3000` da sun'iy API javoblari bilan bajarildi. Haqiqiy bazada yozish/o'chirish bajarilmadi, test yoki audit skripti repozitoriyga qo'shilmadi.

- O'chirishda matn/disabled, ikki tez bosishda bitta DELETE, Escape bilan yopilmaslik tekshirildi.
- Xatoda xabar, qayta yoqilish va qayta urinish; muvaffaqiyatda dialog yopilishi tekshirildi.
- Nusxa yaratishda loading va bitta so'rov tekshirildi.
- Biriktirishning tashqi submit tugmasi loading ko'rsatishi, takror so'rov va tasodifiy navigatsiya bo'lmasligi tekshirildi.
- 390px ekranda pending dialog gorizontal toshib ketmadi.
- `npm run check` va `npm run build` o'tdi.

Git muallifi sessiyada sozlanmaganligi avval aniqlangan; foydalanuvchi identifikatori taxmin qilinmadi.
