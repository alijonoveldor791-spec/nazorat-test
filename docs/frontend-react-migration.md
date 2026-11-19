# Frontendni React.js'ga o'tkazish: AI uchun bajariladigan reja

Sana: 2026-11-19. Holat: barcha sahifalar React'ga ko'chirilgan; yakuniy regressiya mezonlari tekshirilmoqda.
Til: JavaScript + JSX. Maqsad: barcha mavjud frontend funksiyalarini React'ga
ko'chirish; backend, API va ma'lumotlarni o'zgartirmaslik.
Boshlash prompti: [frontend-react-prompt.md](frontend-react-prompt.md).

## 1. Topshiriq chegarasi va qoidalar

- Bu fayl hozirgi funksiyalarni almashtirish bo'yicha texnik topshiriqdir.
- Foydalanuvchi uni amalga oshirishni buyurganda React migratsiyasini bajar.
- Mavjud dizayn, o'zbekcha matnlar, manzillar va amallarni saqla.
- Faqat maket, demo, mock API yoki qisman ishlaydigan versiya bilan tugatma.
- React, React DOM, React Router va Vite ishlat. JSX tanla; TypeScript kiritma.
- Mos paket versiyalarini ish boshlaganda rasmiy hujjatlardan tekshir va lockfile'da saqla.
- Yangi UI/CSS framework, CDN, tashqi shrift, SSR yoki yangi backend kiritma.
- Amaldagi AGENTS.md React/framework va build'ni taqiqlaydi. Ushbu rejani
  amalga oshirish topshirig'i frontend uchun shu bandlarni almashtirishni anglatadi.
- AGENTS.md'da JSX manbalari, React kirishi, paket importlari va build uchun
  zarur bandlarni moslashtir. Backend/xavfsizlik qoidalarini kuchsizlantirma.
- Manba fayllari 250 qatordan oshmasin; har JS/JSX/MJS/CSS boshida vazifa izohi bo'lsin.
- Fayl nomlari kichik harf va defis; funksiyalar camelCase. React komponent
  funksiyalarining nomlari JSX talabi bo'yicha PascalCase bo'lishi mumkin.
- HTMLda inline script/style/hodisa atributlari bo'lmasin. CSS alohida faylda bo'lsin.
- tests/ va doimiy test/audit skriptlarini qayta yaratma; bir martalik
  tekshiruv vositalarini faqat Gitdan chiqarilgan .local/ ichida ishlat.
- Har bosqich dalilini yoz, tekshirilgan bosqichni alohida commit qil.
- Foydalanuvchining mavjud o'zgarishlarini saqla. Push, merge va deploy'ni
  faqat ular alohida so'ralganida bajar.

## 2. O'zgartirish taqiqlangan qismlar

- server/**, server.mjs va netlify/functions/** — bayt darajasida saqlansin.
- API yo'llari, metodlar, body/query/header va javob/xato formatlari o'zgarmasin.
- Autentifikatsiya, rollar, server sessiyalari, ruxsat va egalik qoidalari o'zgarmasin.
- Netlify Blobs, lokal baza, .env va mavjud yozuvlarga migratsiya/reset qo'llama.
- Word/Aiken parser, baholash, muddat va natija yakunlash faqat serverda qolsin.
- Javob kalitlari, shaxsiy o'quvchi kodlari va server sirlarini frontendga chiqarma.
- API orqali mavjud bo'lmagan imkoniyat uchun backendni yashirincha kengaytirma.
  Avval mavjud frontend qanday ishlashini tekshir; haqiqiy yetishmovchilikni aniq qayd et.
- netlify.toml'da faqat frontend build/dev ehtiyoji bo'lsa o'zgartir;
  API redirectlari, functions yo'li va xavfsizlik headerlarini saqla.
- package.json/lock, frontendga tegishli scripts, public HTML/CSS/JS,
  frontend/**, AGENTS.md va hujjatlar migratsiya doirasiga kiradi.

## 3. Hozirgi loyiha va qayta ishlatiladigan kod

- Hozir frontend public/ ichidagi HTML/CSS/ES modullardan iborat.
- public/js/core/dom.js, state.js, properties.js, lifecycle.js — maxsus UI runtime.
- public/js/<rol>/<sahifa>.js — sahifa kirishlari; part/view fayllari UI va holatni bo'ladi.
- public/js/core/api.js — so'rovlar, ApiError, token, logout va timeoutlar.
- public/js/core/attempt-storage.js — draft/natija, brauzer kaliti, oyna egaligi.
- public/js/student/exam-guard.js va violation-sync.js — himoya va hodisa navbati.
- public/js/components/teacher/question-editor-list/ — rasm va boy savol muharriri.
- public/css/, public/assets/ va public/vendor/mathjax/ mahalliy resurslardir.
- API, storage, hisoblash va eksport yordamchilarini imkon qadar qayta ishlat.
- Maxsus el/state/context runtime'iga bog'liq qismlarni React komponent/hook'lariga ko'chir.
- React bilan eski runtime'ni bitta DOM subtree ichida parallel ishlatma.
- Eski runtime'ni barcha iste'molchilar ko'chirilgandan keyingina olib tashla.

## 4. Maqsadli tuzilma va build

```text
frontend/
  main.jsx                 # React kirishi
  app.jsx                  # Router va sahifalar
  pages/student/           # O'quvchi sahifalari
  pages/teacher/           # O'qituvchi sahifalari
  pages/super-admin/       # Bosh admin sahifalari
  components/              # Layout, UI va muharrir komponentlari
  hooks/                   # Sessiya, test, tema va boshqa hook'lar
  lib/                     # API/storage adapterlari va sof yordamchilar
  styles/                  # Zarur qo'shimcha frontend CSS
public/app/                # Faqat generatsiya qilingan React bundle/chunklar
```

- Faqat public/ deploy qilinishini saqla. public/app/ generatsiya natijasi bo'lsin,
  Gitga kirmasin. Mavjud public/assets, vendor va CSS'ni build bilan o'chirma.
- Vite paket importlarini brauzer bundle'iga yig'sin; manba JSX bevosita tarqatilmasin.
- Build public/app/ ichini tozalashi mumkin, public/ ildizini tozalamasin.
- publicDir nusxalashi bilan public/ -> public/app/ rekursiyasi yuzaga kelmasin.
- Mavjud HTML kirishlarini saqla va yakunda umumiy React kirish bundle'iga bog'la.
  Bu server.mjs'ni o'zgartirmasdan bevosita URL ochish va refreshni saqlaydi.
- Bundle kirishi uchun barqaror yo'l tanla, masalan /app/main.js; chunklarni
  alohida yukla. CSS avval mavjud fayllardan olinsin, yangi CSS buildi ham HTMLga ulansin.
- React Router ichki o'tishlarni hujjatni qayta yuklamasdan bajarsin.
- Bosqichma-bosqich ko'chirishda eski va React sahifalar yonma-yon turishi mumkin;
  yakunda barcha sahifalar React bo'lsin, vaqtinchalik ko'priklar olib tashlansin.
- npm run dev mavjud serverni 3000 portida ishga tushirishda davom etsin.
- npm run dev:frontend Vite build'ni watch rejimida yuritishi mumkin; bunda
  localhost:3000 mavjud backend va yangi bundle'larni birga taqdim etadi.
- Alohida HMR dev server ishlatilsa, /api ni mavjud 3000 portiga proxy qil;
  buning uchun backend CORS yoki server kodini o'zgartirma.
- npm run build endi haqiqiy frontend build va kerakli tekshiruvlarni bajarsin.
- npm run check JSX manbalari, 250 qator, kommentlar, qatlamlar va resurslarni tekshirsin.
  Generatsiya qilingan bundle'ga manba qator/import qoidalarini qo'llama.
- Builddan keyin HTML -> bundle -> chunk/CSS havolalari mavjudligini tekshir;
  qoidalarni butunlay o'chirish orqali check'ni yashil qilma.

## 5. Saqlanishi shart bo'lgan sahifalar

- / — tanishuv sahifasi; /index.html eski havolasi ham ishlasin.
- /test-kirish — kodli kirish; /eski-testlar — eski ochiq testlar.
- /test — test ishlash; /natija — o'quvchi natijasi.
- /oqituvchi/kirish va /teacher.html — mavjud login kirishlari.
- /oqituvchi — boshqaruv paneli; /oqituvchi/sinflar — sinflar.
- /oqituvchi/testlar va /oqituvchi/test-tahrir — ro'yxat va muharrir.
- /oqituvchi/natijalar, /oqituvchi/savollar-bazasi, /oqituvchi/sozlamalar.
- /bosh-admin va /bosh-admin/umumiy-bank.
- Mavjud .html, /index.html, oxirgi slash va query-parametrli havolalarni tekshir.
- id, schoolId, code va boshqa mavjud parametrlarni yo'qotma; ruxsatsiz
  kirishlarni hozirgi rolga mos sahifaga yubor. API ruxsatini frontend bilan almashtirma.

## 6. Bajarish bosqichlari

- [x] A. Boshlang'ich holat: git status, HEAD va backend fayllari baseline'ini qayd et.
  Mavjud sahifalar, API chaqiruvlari, storage kalitlari va amallar ro'yxatini tuz.
  Alohida migratsiya branchida ishlashni boshlagin; bazaga yozadigan audit ishga tushirma.
- [x] B. React/Vite asosi: qoidalar, JSX check, build, HTML kirishlari va routing.
  Avval bitta oddiy sahifa va chuqur URL refreshini ishlatib ko'r.
- [x] C. Umumiy UI: layout, navbar/sidebar, modal, toast, loading, tema,
  parol ko'rsatish, safe content, SVG ikonlar va mobil ko'rinish.
- [x] D. Kirish, bosh admin, o'qituvchi paneli, sinflar va sozlamalar.
  Login/rol/session/logout, CRUD va mavjud import/backup amallarini saqla.
- [ ] E. Testlar, savollar bazasi va umumiy bank: ro'yxatlar, filtrlar,
  choraklar, mavzu tanlash, kvota, import, tahrir, nusxalash va eksport.
- [ ] F. Savol muharriri: Word preview, variantlar/javob belgilash, bo'limlar,
  MathML/rasm/jadval, rasm o'lchami va Ctrl+Z/Y, Enter, saqlash/qayta ochish.
- [ ] G. O'quvchi kirishi va imtihon: start, fullscreen, taymer, navigatsiya,
  draft, egalik qulfi, offline/tiklash, buzilish navbati va yakunlash.
- [ ] H. Natijalar: filtr/pagination/statistika, tafsilot/tahlil, ishtirok
  holatlari, fan ballari, o'chirish, Excel/Word va chop etish.
- [ ] I. Yakun: barcha eski UI entry/runtime iste'molchilarini tekshir,
  foydalanilmaydigan kodni olib tashla, hujjatlar va barcha qabul mezonlarini yakunla.

Bosqichni faqat ko'rinish ochilgani uchun tugallangan deb belgilama.
Undagi mavjud amallarni tekshir, natijani yoz va keyingi bosqichga o't.

## 7. Alohida ehtiyot talab qiladigan oqimlar

- nazorat-token sessiya kaliti, nazorat-attempt-v2 va nazorat-result-v2
  yozuvlari hamda brauzer kaliti nomlari/formati bilan moslikni saqla.
- Eski saqlangan urinish/natijani yangi frontend ochib davom ettira olsin.
- requestFullscreen foydalanuvchi bosish hodisasida, await'lardan oldin chaqirilsin.
  Startdan /test ga o'tish fullscreen'ni yo'qotadigan yangi HTML yuklanishi bo'lmasin.
- Ruxsat rad etilishi yoki haqiqiy fokus/fullscreen yo'qolishida himoya oynasi ishlasin.
- Bitta umumiy qoidabuzarlik limiti bor; skrinshot ham shu hisobga kiradi.
  Alohida skrinshot limiti va ikki marta hodisa sanashni qayta kiritma.
- Qoidabuzarlik hodisa IDsi, navbat, answers/version va qayta yuborish mosligini saqla.
- Server muddati haqiqat manbai; taymer render yoki route almashganda qayta boshlanmasin.
- React effect cleanup'lari taymer, listener, AbortController va oyna qulfini tozalasin.
  StrictMode tekshiruvi ikki start/submit yoki yolg'on boshqa-oyna blokini tug'dirmasin.
- Saqlanayotgan draft versiyasi, tez javob almashtirish va kechikkan API javoblarini boshqar.
- Word preview faqat /api/admin/tests/preview orqali ishlasin.
- Rich HTML tozalansin; MathJax tasviri o'rniga asl MathML saqlansin.
  SVG, data-editor-* va UI wrapperlar saqlangan savolga kirib qolmasin.
- Rasm tahririda tanlov/fokus yo'qolmasin; Enter saqlash formasini yubormasin.
  Ctrl+Z/Y o'lchamni qaytarsin; boshqa savol tahriri eski holatga qaytmasin.
- MAJBURIY FANLAR BLOKI nomi, 30+30+10+10+10 tarkib va 189 ball mosligini saqla.
- Savol/variantlar qayta chizilishda bo'shab qolmasin; fayl tanlovi saqlansin.
- Joriy fan nomi, loading va fayl tugmasining tungi rejimdagi hover kontrasti ishlasin.
- Server secretlarini VITE_* yoki brauzerga chiqadigan konfiguratsiyaga ko'chirma.

## 8. Tekshiruv va yakuniy qabul mezonlari

- [ ] npm run check va npm run build muvaffaqiyatli o'tdi.
- [ ] Barcha 16 HTML kirishi, chuqur URL refreshi va eski aliaslar ishlaydi.
- [ ] Barcha amallar haqiqiy mavjud API bilan ulanadi; frontendda demo ma'lumot qolmagan.
- [ ] Login, rol, logout va ruxsatsiz kirish lokal muhitda tekshirildi.
- [ ] Word import -> tahrir -> saqlash -> qayta ochishda matn, variant, rasm va formulalar saqlandi.
- [ ] 90 savolli/5 bo'limli DTM hujjati 189 ball siyosati bilan qabul qilindi.
- [ ] Start -> javob -> draft -> refresh -> davom etish -> submit -> natija ishladi.
- [ ] Ikkinchi oyna, fullscreen/fokus yo'qolishi, screenshot hodisasi va offline/retry tekshirildi.
- [ ] Muddatdan keyin serverga oldin yetgan draft baholanishi UI tomonidan buzilmadi.
- [ ] O'quvchi va o'qituvchi natijalari, filtrlar, eksport va print ishladi.
- [ ] 390/768/1280px, light/dark, klaviatura/fokus va console xatolari tekshirildi.
- [ ] Backend fayllari baseline bilan aynan bir xil: server/, server.mjs, netlify/functions/.
- [ ] API payload/response va storage mosligi qayd etildi; server/baza migratsiyasi yo'q.
- [ ] .env, .netlify, .local va build artefaktlari commitga kirmadi.
- [ ] PLAN.md, docs/ARCHITECTURE.md, README va buyruqlar yakuniy holatga mos.

Sinovlar faqat lokal izolyatsiyalangan baza/fixture bilan bajarilsin.
Mock API ishlatilgan UI tekshiruvini haqiqiy backend sinovi deb ko'rsatma.
Haqiqiy API bilan sinov uchun alohida lokal nusxa yoki xotira muhiti ishlat;
foydalanuvchining mavjud bazasini o'zgartirma. Lokal .env sirlarini hisobotga chiqarmagin.

## 9. Boshqa AI bilan ishni davom ettirish

Har bosqichdan keyin shu hujjatdagi checkboxlarni va qisqa bajarish jurnalini
yangila. Qaysi funksiyalar tekshirildi, nima qolgan va cheklovlar borligini yoz.
Faqat o'qib chiqish yoki reja takrorlash bilan to'xtama: amalga oshirish topshirig'i
berilganda bosqichlarni tugat. Yetishmayotgan muhim ma'lumot bo'lsa aniq savol ber,
javobga bog'liq bo'lmagan ishlarni davom ettir.
Yakuniy hisobotda o'zgargan sahifalar, build/dev buyruqlari, tekshiruv dalillari,
backend diff natijasi, commitlar va qolgan cheklovlarni ko'rsat.

## Bajarish jurnali

- 2026-11-19: Texnik topshiriq yozildi. React paketlari o'rnatilmagan;
  frontend va backend kodi ushbu reja tayyorlash vazifasida o'zgartirilmagan.

- 2026-11-19: migration/react-frontend branchi ochildi. Boshlang'ich HEAD: `9db3663f9a7eeaf3da1ba302803ecbd8375335f0`; ishchi daraxt toza edi. Backend SHA-256 baseline, API va storage/oqim inventarlari Gitdan chiqarilgan `.local/react-migration/` ichida. 16 HTML kirishi sanaldi. Boshlang'ich `npm run check` va `npm run build` o'tdi (build hozir faqat check). Backend va baza o'zgartirilmadi. A bosqichidagi amallar inventarining qo'lda tahlili tugamagan; B?I bajarilmagan. Qabul mezonlari tasdiqlanmagan.

- 2026-11-19 A: API/storage/sahifa/amallar inventari `implementation/react-migration-baseline.md` ga yozildi.

- 2026-11-19 B: React 19.3.1, Router 7.18.6, Vite 8.3.8 locklandi; JSX manbalari frontend/ ga ko'chirildi. 16 HTML umumiy /app/main.js ga ulandi; lazy route chunklar, eski aliaslar va query saqlandi. Chrome smoke: bosh sahifa, kodli kirish, eski testlar, ikkala login aliasi, ruxsatsiz kabinet redirectlari, bo'sh test/natija redirectlari; pageerror yo'q. Build/check o'tdi. Qolgan bosqichlarda amallar tekshiriladi.

- 2026-11-19 C: Umumiy React UI, tema/password, modal/toast va safe content ko'chirildi. Modal fokus trap/return, noyob title ID va toast timer cleanup qo'shildi. Chrome: modal Tab/Shift+Tab/Escape, parol ko'rsatish, SPA hujjati saqlanishi, sarlavha; 390/768/1280 light/dark (6 holat), overflow yo'q, pageerror=0. Build/check o'tdi.

- 2026-11-19 D: Haqiqiy izolyatsiyalangan backend bilan UI login, dashboard, sinf yaratish/tahrirlash/o'chirish, JSON backup yuklash va preview->restore, rol 403 hamda logoutdan keyin eski token 401 tekshirildi. Bosh admin login/maktab/obuna ko'rinishi ochildi. Sessiya hooki hooks/ ga ajratildi, unmountda so'rov bekor qilinadi. pageerror=0; check/build o'tdi.

- 2026-11-19 E (davom etmoqda): Haqiqiy lokal UI orqali mavzu yaratish, Word preview/import, tanlash/kvota, chorak qoralamasi tuzish/saqlash va chorak filtri tekshirildi; pageerror=0. Umumiy bank va eksport tekshiruvi qolgan.
- 2026-11-19 F (davom etmoqda): Namuna DOCX -> preview -> rasm kengligi 240px -> Enter (submit yo'q) -> Ctrl+Z/Y -> saqlash -> qayta ochish o'tdi. Backenddagi savolda asl MathML, jadval, rasm va answer=1 saqlandi; data-editor/SVG/MathJax wrapper yo'q. 90 savolli DTM va boshqa savol bilan regressiya tekshiruvi qolgan.

- 2026-11-19 G/H (davom etmoqda): Haqiqiy lokal backendda start->draft->refresh->submit->natija o'tdi; startda hujjat saqlandi. Natija tafsiloti, XLSX/CSV/Word download va print chaqiruvi o'tdi. To'liq dalillar va tasdiqlanmagan mezonlar `implementation/react-migration-validation.md` da; E?I yakunlangan deb belgilanmagan. README build/dev buyruqlari yangilandi.

- 2026-11-19 F: 90 savol/5 bo'lim (30+30+10+10+10), MAJBURIY FANLAR BLOKI sarlavhali yangi DOCX React preview orqali o'qildi va DTM rejimida haqiqiy lokal serverga saqlandi. pageerror=0.
- 2026-11-19 I (davom etmoqda): frontend/ va public HTML/CSS da eski DOM/state/runtime importlari yo'qligi tekshirildi. Ishlatilmaydigan public/js to'liq olib tashlandi. Keyingi build/check va Chrome smoke o'tdi.
