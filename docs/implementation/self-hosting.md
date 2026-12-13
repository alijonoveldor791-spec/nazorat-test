# Kompyuterda tunnel orqali hosting

Routerga kirmasdan va statik IPsiz tashqi kirish uchun Node backend hamda
cloudflared tashqariga ulanuvchi tunnel ishlaydi. Telefon hotspot yoki boshqa
Wi-Fi ishlatilishi mumkin; tarmoq almashtirilganda ulanish qayta tiklanadi.
Kompyuter yoqilgan va internetga ulangan bo'lishi kerak.

## Saqlash va xavfsizlik

`NAZORAT_SELF_HOSTED=true` production rejimida ham `NAZORAT_LOCAL_DATA`
disk bazasini tanlaydi. Katalog va uchta kamida 32 belgili maxfiy kalit
majburiy; xotira omboriga yashirin o'tish yo'q. Netlify rejimi saqlanadi.
Bitta backend jarayoni ishlatiladi; parallel ikkinchi serverni boshlamang.
`.env`, baza, tunnel binari va loglar Gitga kirmaydi.

Backend faqat `127.0.0.1:3000`da tinglaydi. Tunnel HTTPS bilan chiqaradi.
`NAZORAT_PROXY=cloudflare` faqat loopbackdan kelgan Cloudflare IP sarlavhasini
rate-limit uchun qabul qiladi. Backend Netlifydagi xavfsizlik sarlavhalarini
ham yuboradi. Login, logout, egalik va javob kaliti qoidalari o'zgarmaydi.

## Windows

Rasmiy cloudflared Windows amd64 binari `.local/hosting/cloudflared.exe`da.
`scripts/install-host-windows.ps1` administrator PowerShell orqali bajariladi.
`Nazorat-backend` va `Nazorat-proxy` SYSTEM startup vazifalari yashirin ishlaydi,
jarayon xatolarida qayta boshlanadi, batareyada ham ishlashi mumkin.
`scripts/host-windows.ps1` production rejimini vazifa doirasida belgilaydi;
oddiy `npm run dev` avvalgi lokal rejimda qoladi.

Havola `.local/hosting/tunnel.log` ichida `https://*.trycloudflare.com`.
Bu vaqtinchalik sinov tunnelidir: qayta yaratilganda manzil o'zgaradi va
uzluksiz ishlash kafolati yo'q. Doimiy hosting uchun hisobga ulangan named
Cloudflare tunnel va boshqariladigan domen yoki ngrok doimiy dev domeni kerak.
DuckDNS A yozuvi tunnel o'rnini bosa olmaydi.

To'xtatish: Task Scheduler'da ikkala `Nazorat-*` vazifasini to'xtating.
O'chirish: shu ikki vazifani o'chiring; baza va `.env`ni saqlang.
Uyqu rejimi yoki kompyuter o'chishi saytni uzadi.

## Tekshiruv (2026-12-08)

`npm run check` va `npm run build` o'tdi. Production lokal login/sessiya,
ruxsatsiz 401 va logoutdan so'ng tokenning 401 javobi tekshirildi.
Alohida disk omborida atomik onlyIfNew hamda yangi jarayonda saqlangan
yozuvning qayta o'qilishi o'tdi. Windows startup vazifalari ishga tushirildi;
tashqi HTTPS orqali bosh/kirish sahifalari va JS bundle 200, ruxsatsiz admin
401 qaytardi. Router, uyqudan qaytish va real internet almashtirish sinovi
bajarilmagan. Ngrok hisobi keyingi bosqichda ulandi (quyida).

## Ngrok hisobini ulash

Rasmiy ngrok Windows zip arxivi `.local/hosting`ga yuklanadi; executable
Authenticode imzosi tekshiriladi. `scripts/connect-ngrok.ps1` tokenni faqat
mahalliy yashirin maydonda oladi. Tokenli `.local/hosting/ngrok.yml` ACL'i
yozilishdan oldin joriy foydalanuvchi, SYSTEM va administratorlarga cheklanadi.
Konfiguratsiya tekshirilgach provider.txt ngrokni tanlaydi va ikki vazifa
qayta boshlanadi. Hisob ulanmaguncha Cloudflare rejimi saqlanadi.
Ngrokning bepul dev domeni agent qayta boshlanganda saqlanadi; trafik va
boshqa xizmat cheklovlari hisob tarifiga bog'liq. DuckDNS avtomatik ulanmaydi.
So'rov inspection'i o'chiriladi; lokal agent API faqat 127.0.0.1:4040da.
Ngrok mijoz IPsini X-Forwarded-For oxiriga qo'shadi; faqat shu oxirgi IP
va faqat loopbackdagi tanlangan tunnel ishonchli hisoblanadi.

Ngrok ulanishi tekshirildi (2026-12-08): bosh/kirish sahifalari va JS bundle
HTTPS orqali 200, ruxsatsiz admin 401. Proxy vazifasini qayta boshlagandan
keyin ayni dev domen saqlandi va HTTP 200 qaytdi. Ngrok rejimida lokal
login/sessiya/logout tekshirildi; logout eski tokenni bekor qildi. Token
fayli ACL'i joriy foydalanuvchi, SYSTEM va administratorlar bilan cheklangan.
Haqiqiy tarmoq almashtirish va Windows reboot sinovi bajarilmagan.

2026-12-09: Bir bosishda ishga tushirish: ishga-tushirish.cmd va scripts/start-platform-windows.ps1 mavjud Nazorat-backend/proxy vazifalarini takrorlamasdan boshlaydi, HTTP va JS bundle tayyorligini kutadi, lokal brauzerni ochadi. Baza mavjud server tomonidan ochiladi; konfiguratsiya va ma'lumotlar o'zgartirilmaydi. Desktop: Nazoratni ishga tushirish. -NoBrowser bilan lokal tayyorlik va ngrok havolasi tekshirildi. O'chirish: ochirish.cmd va scripts/stop-platform-windows.ps1 proxy/backend Windows vazifalarini to'xtatadi, 3000/4040 tinglovchilari yopilishini tekshiradi; Desktop: Nazoratni ochirish. Start-stop va takroriy stop lokal tekshirildi. Windows qayta yoqilganda mavjud startup vazifalari yana ishga tushadi. 2026-12-09: scripts/platform-panel-windows.ps1 yagona Windows Forms panelida Ishga tushirish va O'chirish tugmalarini beradi; amallar yashirin jarayonda bajariladi, natija panelda chiqadi. Desktopdagi ikki eski yorliq o'rniga Nazorat paneli qoldirildi. -Verify panel tugmalari orqali start/stopni tekshiradi.
