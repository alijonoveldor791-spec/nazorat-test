# O'quvchi hisoblari (2026-12-14)

Foydalanuvchining yangi talabi eski akkauntsiz kirish qoidasini almashtirdi:
bosh sahifada Ro'yxatdan o'tish va Kirish; keyin maktab IDsi/test kodi.
O'qituvchi va bosh admin hisoblari hamda vakolatlari o'zgarmagan.

## Oqim va qatlamlar

- `StudentAccountGate` kodli va eski testlar sahifalarini sessiya bilan ochadi.
- `StudentAuthForm`: ism, familiya, login/parol, parol tasdig'i va Google kirishi.
- `StudentAccountBar`: hisob, chiqish, parol almashtirish; Google hisobiga
  ixtiyoriy login-parol yaratish. Ism-familiya test formasiga oldindan tushadi.
- `/api/student-auth/*` routes → student account/session/Google services →
  student-accounts repository. Saqlash provayderi mavjud disk yoki Netlify Blobs.
- `student-accounts`, `student-logins`, `student-google-state` alohida omborlar;
  `sessions`da studentId saqlanadi. Login CAS rezervi parallel band qilishni cheklaydi.
- Parollar scrypt hash; sessiya HttpOnly, SameSite=Lax, tashqi HTTPSda Secure.
  Cookie'da parol/verifier yo'q; logout server yozuvini o'chiradi, parol o'zgarishi
  hisob versiyasi orqali boshqa sessiyalarni bekor qiladi. POST manbasi tekshiriladi.
- Resolve va ikkala start endpoint serverda student sessiyasini talab qiladi.
  Hisob admin sessiyasi o'rnida ishlamaydi; maktab/sinf/test egaligi saqlanadi.
- Yangi urinish kaliti test + sinf + student account ID; browserKey limitni
  yangilamaydi. Faol urinish boshqa brauzerda 409 beradi. Alohida hisoblar
  alohida qatnashuvchi; bu haqiqiy inson boshiga yagona hisob kafolati emas.
- Oldingi anonim urinishlar hisobga ism bo'yicha avtomatik biriktirilmaydi.
  Avvalgi urinish tokeni, brauzer egaligi, draft, deadline, natija idempotentligi
  va natija formati saqlanadi. Ochiq API roster/parol yoki javob kalitini olmaydi.

## Google ulash

Google Cloud Console'da loyiha → Google Auth Platform: branding, audience va
Web application OAuth client yarating. Google'ning
[OpenID Connect yo'riqnomasi](https://developers.google.com/identity/openid-connect/openid-connect)
bo'yicha authorized redirect URI aynan quyidagiga mos bo'lsin:

`https://tiptop-uncoated-upgrade.ngrok-free.dev/api/student-auth/google/callback`

`.env`ga (yoki Netlify environment'ga) quyidagilarni kiriting:

```dotenv
GOOGLE_CLIENT_ID=Google bergan client ID
GOOGLE_CLIENT_SECRET=Google bergan client secret
GOOGLE_REDIRECT_URI=https://tiptop-uncoated-upgrade.ngrok-free.dev/api/student-auth/google/callback
```

Secret faqat serverda; frontend bundle'ga kiritilmaydi. So'ng Nazorat panelida
serverni to'xtatib qayta oching. Lokal sinov uchun alohida authorized redirect:
`http://127.0.0.1:8897/api/student-auth/google/callback`.
Testing audience bo'lsa test foydalanuvchilarini qo'shing; barcha foydalanuvchilar
uchun Google konsolidagi tegishli publishing sozlamasini tugating.
Kalitlar kiritilmaguncha Google tugmasi o'chirilgan, oddiy signup/login ishlaydi.

Google oqimi server redirect orqali: state brauzer cookie'siga bog'langan va
bir martalik, 10 daqiqali; PKCE, nonce, RS256/JWKS, issuer, audience, vaqt va
verified email tekshiriladi. Hisob Google sub bo'yicha; email o'xshashligi bilan
boshqa hisobga avtomatik bog'lanmaydi. Qaytish faqat ruxsatli ichki sahifalarga;
test deep link parametrlari saqlanadi. Google tokenlari doimiy saqlanmaydi.
Node HTTP adapteri ikkita Set-Cookie sarlavhasini alohida yuboradi.

## Tekshiruv

- Lokal router: parallel signup, band login, noto'g'ri parol, role/CSRF,
  maktab/sinf chegarasi, anonymous start 401, browser egaligi, account limiti,
  javob kaliti chiqmasligi, submission idempotentligi, logout/parol rotatsiyasi.
- Google mock: imzo/audience, yo'q cookie, state replay, Google hisobiga parol.
- `npm run dev` alohida disk katalogida: Edge 320/390/1440 signup/login,
  validatsiya, reload sessiyasi, parol o'zgarishi, logout va legacy gate.
- Server qayta boshlangach hisob va sessiya diskda saqlanishi tekshirildi.
- Mock Google bilan haqiqiy lokal HTTP/browser callback, ikkita cookie,
  state tozalanishi, deep link, Google hisobiga login/parol yaratish tekshirildi.
- `npm run check`, `npm run build` va `git diff --check` o'tdi.
- Haqiqiy Google OAuth hisob kalitlari kiritilmagan; Google hisobida haqiqiy
  consent/kirish hali tekshirilmagan. Parollar faqat ajratilgan lokal muhitda sinaldi.
- Nazorat-backend qayta ishga tushirildi; mavjud ngrok havolasi orqali config
  va test-kirish sahifasi 200 qaytardi, googleEnabled=false. Tunnel faol qoldi.

Mahalliy parolli hisob uchun email orqali parol tiklash qo'shilmagan. Google
hisobiga kirish Google tomonidan boshqariladi. Yangi public roster yoki admin
vakolati yo'q. Vaqtinchalik sinov skriptlari faqat Gitdan tashqari `.local/`da.
