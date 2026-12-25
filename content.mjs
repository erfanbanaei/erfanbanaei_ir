export const social = {
  github:["GitHub","https://github.com/erfanbanaei"],
  linkedin:["LinkedIn","https://www.linkedin.com/in/erfanbanaeii/"],
  telegram:["Telegram","https://t.me/erfanbanaei_ir"],
  x:["X","https://twitter.com/erfan_banaei"],
  youtube:["YouTube","https://youtube.com/@erfanbanaei"]
}
export const originalProjects = [
  {slug:'heshiyar-mali', image:'hoshyar', name:['هشیار مالی','Hoshyar Mali'],type:['اپلیکیشن موبایل و وب','Mobile & web app'],
   summary:['محاسبه و مقایسهٔ وام، سود و قیمت طلا','A toolkit for loans, interest and gold prices'],
   body:['برای مقایسهٔ دو وام، مبلغ قسط به‌تنهایی کافی نیست. هشیار مالی با گرفتن مبلغ وام، نرخ سود و مدت بازپرداخت، قسط ماهانه و مجموع بازپرداخت را کنار هم نشان می‌دهد. محاسبهٔ سود مرکب و بررسی فاکتور طلا هم در همین اپ انجام می‌شود.','A monthly payment only tells part of the story. Hoshyar Mali puts the monthly installment next to the total repayment so people can compare offers. The same app includes tools for compound interest and gold invoices.'],
   details:['این اپ را با فلاتر برای اندروید و وب توسعه داده‌ام. ابزارها از صفحهٔ اصلی در دسترس‌اند و هر محاسبه نتیجه را در همان صفحه نشان می‌دهد.','I developed the Android and web app with Flutter. Each tool is accessible from the home screen and displays results alongside the inputs.'],
   tech:['Flutter','Dart','GetX','SQLite','PWA'],demo:'https://web.hoshyarmali.ir/',website:'https://hoshyarmali.ir/'},
  {slug:'learning-app',image:'learning',name:['اپلیکیشن آموزشی','Learning app'],type:['رابط کاربری','App interface'],
   summary:['مرور دوره‌ها و انتخاب درس بعدی','Course discovery and lesson navigation'],
   body:['در این پروژه مسیر انتخاب یک دوره تا رسیدن به درس‌های آن را با فلاتر پیاده کردم. کاربر می‌تواند از دسته‌بندی‌های صفحهٔ اصلی به جزئیات دوره برود و عنوان هر درس را پیش از شروع ببیند.','I built the Flutter flow from browsing categories to opening a course and choosing a lesson. Course detail screens give learners a view of the syllabus before they begin.'],
   details:['کارت‌های دوره، دسته‌بندی‌ها و فهرست درس‌ها بخش‌های اصلی این نمونه هستند.','The demo includes course cards, topic categories and lesson lists.'],
   tech:['Flutter','Dart','GetX'],demo:'https://learning.erfanbanaei.ir/',repo:'Flutter_Learning_Ui',figma:'1116625179283253250',credit:'imajidesigns'},
  {slug:'coffee-app',image:'coffee',name:['اپلیکیشن کافی‌شاپ','Coffee shop'],type:['رابط کاربری','App interface'],
   summary:['منوی قهوه و انتخاب اندازهٔ نوشیدنی','A coffee menu with size selection'],
   body:['یک منوی تیره با عکس‌های بزرگ که از فهرست قهوه‌ها به صفحهٔ هر نوشیدنی می‌رسد. کاربر در صفحهٔ محصول توضیحات قهوه را می‌خواند، اندازه را انتخاب می‌کند و قیمت را می‌بیند.','A dark, photo-led menu takes people from a coffee list to each drink. The product page brings the description, size selection and price together.'],
   details:['در پیاده‌سازی با فلاتر روی فاصله‌گذاری کارت‌ها، نمایش عکس محصول و تفاوت واضح میان اندازه‌های انتخاب‌شده و انتخاب‌نشده تمرکز کردم.','I focused on spacing the Flutter cards, scaling the product photography and making the selected size easy to distinguish.'],
   tech:['Flutter','Dart'],demo:'https://coffee.erfanbanaei.ir/',repo:'Flutter_Coffee_Ui',figma:'1328448248372679805/coffee-shop-app',credit:'imajidesigns'},
  {slug:'medical-app',image:'medical',name:['اپلیکیشن پزشکی','Medical app'],type:['رابط کاربری','App interface'],
   summary:['پیدا کردن پزشک بر اساس تخصص','Browse doctors by specialty'],
   body:['از میان تخصص‌ها یک مورد را انتخاب کنید و بعد اطلاعات پزشک را ببینید. این نمونه، صفحهٔ اصلی خدمات پزشکی و مسیر مرور پزشکان را به هم وصل می‌کند.','The Flutter demo connects a healthcare home screen to a directory of doctors. Choose a specialty, browse the list and explore a doctor’s profile.'],
   details:['برای نمایش اطلاعات تکرارشوندهٔ پزشکان از کارت‌های مشترک استفاده کردم. این پروژه نمونهٔ رابط کاربری است و نوبت واقعی ثبت نمی‌کند.','I built reusable cards for the practitioner listings. The interface is a prototype and does not book real appointments.'],
   tech:['Flutter','Dart','GetX'],demo:'https://medical.erfanbanaei.ir/',repo:'Flutter_Medical_App',figma:'1106584451548034257',credit:'Bony Fasius Gultom'},
  {slug:'fintech-app',image:'fintech',name:['کیف پول دیجیتال','Digital wallet'],type:['رابط کاربری','App interface'],
   summary:['نمای کلی موجودی و روند تراکنش‌ها','Balance overview and transaction trends'],
   body:['این نمونه از یک داشبورد مالی، موجودی، آخرین تراکنش‌ها و نمودار گردش حساب را کنار هم می‌گذارد تا کاربر از یک نمای کلی به جزئیات پرداخت‌ها برسد.','This wallet dashboard brings balances, recent activity and transaction charts together, with an overview that leads into individual payments.'],
   details:['در پیاده‌سازی طرح با فلاتر، خوانایی عددها و تفکیک واریزها و برداشت‌ها اولویت داشت. داده‌های این نمونه آزمایشی‌اند.','I focused on legible amounts and clear distinctions between credits and debits in Flutter. The interface uses sample data.'],
   tech:['Flutter','Dart'],demo:'https://fintech.erfanbanaei.ir/',repo:'Flutter_Fintech_Ui',figma:'1144207300426743287/financy-fintech-app',credit:'Nickelfox'},
  {slug:'login-register-ui',image:'login',name:['ورود و ثبت‌نام','Sign-in & registration'],type:['قالب فلاتر','Flutter template'],
   summary:['ساخت حساب، ورود و بازیابی رمز','Account creation, sign-in and recovery'],
   body:['این قالب مسیر اولین ورود به اپ را پوشش می‌دهد. بعد از صفحهٔ معرفی، کاربر می‌تواند با ایمیل یا شماره تلفن وارد شود، حساب تازه بسازد یا بازیابی رمز را انتخاب کند.','The template covers the first visit to an app, from onboarding to email or phone sign-in, new account registration and password recovery.'],
   details:['صفحه‌ها را در قالب یک پروژهٔ فلاتر پیاده کردم تا بتوان فرم‌ها و اجزای آن را در پروژه‌های دیگر هم به کار برد.','I implemented these screens in a Flutter project so the form components can be reused across apps.'],
   tech:['Flutter','Dart'],demo:'https://fhasier.erfanbanaei.ir/',repo:'Flutter_Login_Ui',figma:'1381562256764369656/onboarding-fhasier-mobile-app',credit:'imajidesigns'}
]
export const jobs=[
 [['توسعه‌دهنده فلاتر','Flutter developer'],['هلدینگ پارسه','Parse Holding'],['در حال حاضر','Current position'],['توسعهٔ اپلیکیشن‌های موبایل و وب، از جمله سیجام برای ثبت و پیگیری درخواست‌های خدمات سازمانی.','Building mobile and web applications, including Sijaam for submitting and tracking corporate service requests.']],
 [['توسعه‌دهنده فلاتر','Flutter developer'],['فریلنس','Freelance'],['مهر ۱۴۰۱ تا مهر ۱۴۰۳','Oct 2022 – Oct 2024'],['ساخت اپ‌های موبایل و وب برای استارتاپ‌ها و اتصال آن‌ها به سرویس‌های تحت وب و Firebase.','Built mobile and web apps for startups and connected them to REST APIs and Firebase.']],
 [['برنامه‌نویس پایتون','Python developer'],['فریلنس','Freelance'],['بهمن ۱۳۹۶ تا مهر ۱۴۰۱','Jan 2018 – Oct 2022'],['توسعهٔ نرم‌افزارهای ویندوزی، ربات‌های تلگرام و اسکریپت‌های خودکارسازی.','Created Windows software, Telegram bots and scripts for repetitive tasks.']]
]
export const articles=[
 ['ferlie-terminal-editor-nano-alternative','2026-12-25','ویرایش فایل در ترمینال با Ferlie به جای Nano','Editing files in the terminal with Ferlie instead of Nano'],
 ['flutter-redesign-with-codex','2026-12-25','چطور با Codex ظاهر اپ فلاتر را تغییر بدهیم و منطق آن را حفظ کنیم؟','Redesigning a Flutter app with Codex while keeping its logic intact'],
 ['network-ports-reference','2026-07-10','راهنمای فارسی پورت‌های شبکه با NetPorts','Exploring network ports with NetPorts'],
 ['jobradarir-telegram-job-bot','2026-07-07','دریافت آگهی‌های استخدام در تلگرام با JobRadarIR','Getting job alerts in Telegram with JobRadarIR'],
 ['syntax-symbols-programming','2026-04-21','علامت‌های نگارشی در کد چه معنایی دارند؟','A guide to punctuation in code'],
 ['generics-in-programming','2026-04-18','جنریک‌ها در برنامه‌نویسی چه کاربردی دارند؟','When and why to use generics'],
 ['custom-search-engine-browser','2026-04-11','افزودن موتور جست‌وجوی دلخواه به مرورگر','Adding a custom search engine to your browser'],
 ['search-engines-irani','2026-04-07','آشنایی با موتورهای جست‌وجوی ایرانی','A look at Iranian search engines'],
 ['hoshyar-mali-app','2026-04-04','نگاهی به ابزارهای اپلیکیشن هشیار مالی','A tour of Hoshyar Mali']
]
