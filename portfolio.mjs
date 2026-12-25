import {originalProjects} from './content.mjs'

const [hoshyar]=originalProjects
const app=['اپلیکیشن موبایل','Mobile app'], appWeb=['اپلیکیشن موبایل و وب','Mobile & web app']
const site=['وب‌سایت','Website'], bot=['ربات تلگرام','Telegram bot']
const shots=(path,count,extension='webp')=>Array.from({length:count},(_,i)=>path+(i+1)+'.'+extension)
const sijaamScreens=['home','registration-services','create-order','order-history','license-inquiry','rating-services','upload-documents','contract-details','payment-history','wallet','support','tenders','customer-club','customer-levels','wheel-of-fortune']
export const featured=[
 {slug:'sijaam',image:'sijaam',name:['سیجام','Sijaam'],type:app,kind:'apps',
  summary:['ثبت و پیگیری خدمات کسب‌وکار','Business service requests and tracking'],
  body:['در سیجام می‌شه برای ثبت شرکت و برند درخواست داد، مدارک رو فرستاد و مرحله‌به‌مرحله وضعیت هر سفارش رو دید. برای هر شرکت هم یک پرونده با سوابق و اطلاعات اعضا وجود داره.','Sijaam brings company and trademark registration, document uploads and order tracking together. Each company has a file with its own records and members.'],
  details:['در تیم هلدینگ پارسه روی فرم‌های ثبت درخواست، اعتبارسنجی اطلاعات و پیگیری فرایندها کار کردم. برای ارتباط با سرویس‌ها از Dio و برای مدیریت وضعیت صفحه‌ها و مسیریابی از GetX استفاده کردم.','At Parse Holding I worked on request forms, input validation and tracking. I used Dio for API requests and GetX for state management and routing.'],
  tech:['Flutter','Dart','GetX','Dio','REST API'],website:'https://sijaam.com/',shots:sijaamScreens.map(s=>'sijaam/'+s+'.webp')},
 {...hoshyar,kind:'apps',type:appWeb,shots:shots('hoshyar',4),
  summary:['مقایسهٔ وام، بازده سرمایه‌گذاری و محاسبات طلا','Loan comparisons, investments and gold calculations'],
  body:['قسط کمتر همیشه به معنی وام ارزان‌تر نیست. در هشیار مالی می‌تونی قسط و مجموع بازپرداخت دو وام رو کنار هم ببینی، سود مرکب و بازده سرمایه‌گذاری رو حساب کنی یا جزئیات فاکتور طلا رو بررسی کنی.','A lower monthly payment can hide a higher total cost. Hoshyar Mali compares two loans side by side and includes calculators for compound interest, investment returns and gold invoices.'],
  details:['رابط کاربری رو طراحی کردم و نسخه‌های اندروید و وب رو با فلاتر و معماری تمیز ساختم. برای بخش سرور از PHP و برای پنل مدیریت از وردپرس استفاده کردم.','I designed the interface and built the Android and web apps with Flutter and Clean Architecture. The backend runs on PHP with a WordPress admin panel.'],
  tech:['Flutter','Dart','GetX','Clean Architecture','SQLite','REST API','PWA','PHP','WordPress'],
  package:'ir.hoshyarmali',apk:'https://blog.erfanbanaei.ir/HoshyarMali-Apk/app-release.apk',article:'https://blog.erfanbanaei.ir/hoshyar-mali-app/'},
 {slug:'random',image:'random',name:['رندوم','Random'],type:appWeb,kind:'apps',
  summary:['۱۷ ابزار برای قرعه‌کشی و بازی‌های گروهی','17 tools for draws and party games'],
  body:['از بین اسم‌ها برنده انتخاب کن، شانس هر گزینه رو روی گردونه تعیین کن یا برای یک بازی گروهی تیم بساز. توی طراحی جدید، ۱۷ ابزار با آیکن‌های خمیری کنار هم قرار گرفتن.','Pick a name, give each option its own odds on a wheel or divide a group into teams. The redesign brings 17 tools together with clay-style icons.'],
  details:['در بازطراحی رندوم با کمک Codex، ابزارها رو دسته‌بندی کردم و به نسخهٔ وب و موبایل ظاهر تازه‌ای دادم. چرخ شانس، تیم‌بندی و انتخاب رنگ از نمونه‌هایی هستن که توی تصاویر می‌بینی.','I used Codex to help redesign the mobile and web experience and organize the tools into categories. The screenshots include the wheel, team builder and color picker.'],
  note:['تصاویر بازار پیش‌نمایش نسخهٔ ۰٫۲٫۰ هستن. برای دیدن طراحی جدید، نسخهٔ وب رو باز کن. نسخهٔ اندروید هر فروشگاه ممکنه متفاوت باشه.','The Bazaar screenshots preview version 0.2.0. Open the web app to try the redesign. Android releases may vary by store.'],
  shots:shots('random/random-',8),tech:['Flutter','Dart','PWA','Codex'],demo:'https://random.erfanbanaei.ir/',package:'ir.erfanbanaei.random',repo:'RandomApp'},
 {slug:'qr-code',image:'qr',name:['کیوآر کد و بارکد','QR & Barcode'],type:app,kind:'apps',
  summary:['ساخت و اسکن کدهای QR و بارکد','Create and scan QR codes and barcodes'],
  body:['لینک، متن، شماره تلفن یا اطلاعات وای‌فای رو به کد QR تبدیل کن. کدها رو با دوربین اسکن کن و برای دسترسی دوباره به تاریخچه برگرد.','Turn a link, text, phone number or Wi-Fi details into a QR code. Scan codes with the camera and revisit previous results in the history.'],
  details:['صفحه‌های ساخت، اسکن و تاریخچه رو در فلاتر پیاده کردم. کاربر می‌تونه ظاهر کد رو شخصی‌سازی کنه و بعد تصویرش رو ذخیره کنه یا به اشتراک بذاره.','I built the creation, scanning and history screens in Flutter, with controls for styling, saving and sharing the generated code.'],
  shots:[2,1,3,4,5].map(i=>'qr/qr-'+i+'.webp'),tech:['Flutter','Dart','QR Code','Barcode'],package:'ir.erfanbanaei.qrcode',repo:'QRCodeApp'}
]
export const websites=[
 {slug:'netports',image:'netports',name:['نت‌پورتز','NetPorts'],kind:'web',type:site,website:'https://netports.ir/',repo:'NetPorts',shots:['netports-home.jpg','netports-mobile.jpg'],
  summary:['مرجع دوزبانهٔ پورت‌ها و پروتکل‌های شبکه','A bilingual reference for network ports and protocols'],
  body:['با شمارهٔ پورت یا اسم سرویس توی فهرست جست‌وجو کن و توضیح فارسی یا انگلیسی هر پروتکل رو بخون. محاسبه‌گر ساب‌نت و ابزارهای IP، DNS و WHOIS هم کنار مرجع در دسترسن.','Look up a port number or service name and read the protocol description in English or Persian. The reference also includes a subnet calculator and tools for IP, DNS and WHOIS.'],
  details:['جدول و فهرست قابل جست‌وجو رو با Next.js و TypeScript ساختم. نسخهٔ نصب‌شدنی سایت اجازه می‌ده مرجع پورت‌ها رو آفلاین هم مرور کنی.','I built the searchable directory and table with Next.js and TypeScript. The installable web app makes the port reference available offline.'],
  tech:['Next.js','React','TypeScript','Tailwind CSS','PWA'],article:'https://blog.erfanbanaei.ir/network-ports-reference/'},
 {slug:'tendohub',image:'tendohub',name:['تندوهاب','TendoHub'],kind:'web',type:site,website:'https://tendohub.ir/',
  shots:['tendohub-home.jpg','tendohub-mobile.jpg'],org:'https://github.com/TendoHub',source:'https://github.com/TendoHub/TendoHub',
  note:['تصاویر از اجرای محلی کد تندوهاب گرفته شدن. تعداد بازی‌ها و بازیکن‌ها توی تصویر مربوط به داده‌های نمونه‌ست.','These screenshots show a local build of TendoHub. The game and player counts use sample data.'],
  post:'https://t.me/erfanbanaei_ir/196',
  summary:['آرشیو و فهرست شخصی بازی‌های نینتندو','A Nintendo catalog and personal game tracker'],
  body:['کدوم بازی‌ها رو داری؟ کدوم رو شروع کردی و کدوم رو تا آخر رفتی؟ در تندوهاب می‌تونی از بین بیش از ۱۵ هزار بازی نینتندو، فهرست خودت رو بسازی و کنسول هر بازی رو هم ثبت کنی.','Track the games you own, the ones you’ve started and the ones you’ve finished. Build a personal list from over 15,000 Nintendo titles and record the console you used for each.'],
  details:['کنار فهرست بازی‌ها، برای هر عنوان بخشی برای اطلاعات و تصاویر در نظر گرفتم. راهنماها و گفت‌وگو با بقیهٔ بازیکن‌ها هم بخشی از تندوهابه.','Alongside the tracker, each title has its own details and images. Readers can also explore guides and discuss games with other players.'],tech:['Next.js','TypeScript','Tailwind CSS','Prisma','SQLite']}
]
export const moreProjects=[
 {slug:'jobradar',name:['جاب‌رادار','JobRadarIR'],type:['ربات و مینی‌اپ تلگرام','Telegram bot & mini app'],icon:'briefcase',repo:'JobOffer',telegram:'https://t.me/JobRadarIRBot',article:'https://blog.erfanbanaei.ir/jobradarir-telegram-job-bot/',
  summary:['اعلان فرصت‌های شغلی از چهار سایت کاریابی','Job alerts from four recruitment sites'],
  body:['عنوان شغلی، شهر و نوع همکاری رو یک بار مشخص کن. جاب‌رادار هر ۱۵ دقیقه آگهی‌های جدید جابینجا، جاب‌ویژن، ای‌استخدام و ایران‌تلنت رو بررسی می‌کنه و نتیجه‌های مرتبط رو در تلگرام می‌فرسته.','Set a job title, city and work arrangement. JobRadar checks Jobinja, JobVision, E-estekhdam and IranTalent every 15 minutes and delivers matching listings in Telegram.'],
  details:['برای تنظیم جست‌وجوها، هم ربات و هم مینی‌اپ تلگرام رو ساختم. وظیفهٔ زمان‌بندی بررسی آگهی‌ها با Celery و ذخیرهٔ نتایج با PostgreSQL است.','I built a Telegram bot and mini app for managing searches. Celery schedules the checks and PostgreSQL stores the results.'],tech:['Python','Django','aiogram','Celery','Redis','PostgreSQL','Docker']},
 {slug:'baziroo',name:['بازی‌رو','BaziRooBot'],type:bot,icon:'gamepad',repo:'BaziRooBot',telegram:'https://t.me/BaziRooBot',
  summary:['۱۱ بازی در گفت‌وگوهای تلگرام','11 games inside Telegram chats'],
  body:['بازی‌رو به کاربرها اجازه می‌ده داخل گفت‌وگوی تلگرام با هم دوز، حدس کلمه، مین‌روب و چند بازی دیگه انجام بدن. هر بازی از طریق حالت اینلاین شروع می‌شه.','BaziRooBot starts games right inside a Telegram conversation, including tic-tac-toe, word guessing and Minesweeper.'],tech:['Python','aiogram']},
]
export const gallery=[...featured,...websites]
export const projects=[...gallery,...moreProjects]

// Keep old bookmarks pointing to the project section.
export const legacySlugs=[
 "spy",
 "worktime",
 "sijaam-admin",
 "portfolio",
 "blog-site",
 "infoz",
 "learning-app",
 "coffee-app",
 "medical-app",
 "fintech-app",
 "login-register-ui",
 "flashcardbot",
 "managerbuybot",
 "fingilishbot",
 "textformatbot",
 "fulltoolsbot",
 "wallpaperbot-pyrogram",
 "biobot",
 "adminbot",
 "whoisbot",
 "managerbuy",
 "flashcardcli",
 "fulltools-bash"
]
