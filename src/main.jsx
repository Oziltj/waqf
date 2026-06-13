import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  BookOpen,
  Building2,
  ChevronDown,
  Droplets,
  FileCheck2,
  GraduationCap,
  HandCoins,
  HeartHandshake,
  Landmark,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import "./styles.css";

const languages = [
  { code: "tg", label: "Тоҷикӣ", menuLabel: "ТОҶ", flag: "/assets/flags/tj.png" },
  { code: "ru", label: "Русский", menuLabel: "РУС", flag: "/assets/flags/ru.png" },
  { code: "en", label: "English", menuLabel: "ENG", flag: "/assets/flags/gb.png" },
  { code: "uz", label: "O'zbek", menuLabel: "UZB", flag: "/assets/flags/uz.png" },
  { code: "ar", label: "العربية", menuLabel: "عربي", flag: "/assets/flags/sa.png", dir: "rtl" },
  { code: "fa", label: "فارسی", menuLabel: "FA", flag: "/assets/flags/ir.png", dir: "rtl" },
];

const brand = "Ташкилоти Чамъиятии Хайриявии ВАКФ";

const copy = {
  tg: {
    nav: ["Асосӣ", "Вақф", "Лоиҳаҳо", "Шаффофият", "Саволҳо"],
    heroEyebrow: "Вақфи муосир таҳти назорати бонки исломӣ",
    heroTitle: "Бо вақф таъсири мондагор эҷод кунед",
    heroText:
      "Саҳми шумо ба фонди доимӣ табдил ёфта, аз даромади он мактаб, тандурустӣ ва оби тоза барои ҷомеа дастгирӣ мешавад.",
    donate: "Саҳм гузоштан",
    learn: "Фаҳмидани вақф",
    contact: "Тамос",
    trustTitle: "Эътимод, шариат ва ҳисобот дар як низом",
    trustText:
      "Модели идоракунӣ ба шаффофияти молиявӣ, назорати мустақил ва принсипҳои молияи исломӣ такя мекунад.",
    whatTitle: "Вақф чист?",
    whatText:
      "Вақф садақаи устувор аст: сармоя нигоҳ дошта мешавад, даромад ба манфиати иҷтимоӣ равона мегардад.",
    charity: "Садақаи якдафъаина",
    waqf: "Вақфи устувор",
    charityText: "Ёрӣ фавран мерасад, аммо таъсир одатан як давраро фаро мегирад.",
    waqfText: "Сармоя кор мекунад ва фоида солҳои зиёд ба ҷомеа бармегардад.",
    statsTitle: "Натиҷаҳо бо рақамҳо",
    projectsTitle: "3 лоиҳаи фаъол",
    projectsText:
      "Ҳар лоиҳа бо мақсад, пешрафт ва ҳисоботи равшан пеш бурда мешавад.",
    howTitle: "Саҳми шумо чӣ гуна кор мекунад",
    whyTitle: "Чаро ин фонд",
    financeKicker: "Идоракунии молия",
    financeTitle: "Ҳисобҳо ва молияи худро аз ҳар ҷо идора кунед",
    financeText:
      "Назорати маблағҳо, ҳисобҳо ва ҳаракати молиявӣ дар як фазои равшан барои корбарони муосир.",
    financeCta: "Оғоз кардан",
    testimonialsTitle: "Овозҳои эътимод",
    faqTitle: "Саволҳои маъмул",
    finalTitle: "Саҳми шумо метавонад ба наслҳо фоида расонад",
    finalText:
      "Як саҳми имрӯз метавонад дониш, саломатӣ ва имкониятро барои солҳои оянда нигоҳ дорад.",
    start: "Оғози вақфи шумо",
    footerText:
      "Фонди хайриявии вақф барои таъсири устувори иҷтимоӣ бо равиши муосири финтех.",
  },
  ru: {
    nav: ["Главная", "Вакф", "Проекты", "Прозрачность", "FAQ"],
    heroEyebrow: "Современный вакф под надзором исламского банка",
    heroTitle: "Долгосрочное благо через вакф",
    heroText:
      "Ваш вклад становится устойчивым фондом, а доход направляется на школы, здравоохранение и чистую воду для общества.",
    donate: "Пожертвовать",
    learn: "Узнать о вакфе",
    contact: "Связаться",
    trustTitle: "Доверие, шариат и отчетность в одной системе",
    trustText:
      "Модель управления основана на финансовой прозрачности, независимом надзоре и принципах исламских финансов.",
    whatTitle: "Что такое вакф?",
    whatText:
      "Вакф — это устойчивая благотворительность: основной капитал сохраняется, а доход направляется на социальную пользу.",
    charity: "Разовая помощь",
    waqf: "Устойчивый вакф",
    charityText: "Помощь приходит сразу, но эффект обычно ограничен одним периодом.",
    waqfText: "Капитал работает, а прибыль возвращается обществу долгие годы.",
    statsTitle: "Воздействие в цифрах",
    projectsTitle: "3 активных проекта",
    projectsText:
      "Каждый проект ведется с понятной целью, прогрессом и прозрачной отчетностью.",
    howTitle: "Как работает ваш вклад",
    whyTitle: "Почему выбирают наш фонд",
    financeKicker: "Управление финансами",
    financeTitle: "Управляйте финансами и счетами в любом месте",
    financeText:
      "Контролируйте средства, счета и финансовые операции в одном удобном пространстве для современных пользователей.",
    financeCta: "Попробовать",
    testimonialsTitle: "Истории доверия",
    faqTitle: "Частые вопросы",
    finalTitle: "Ваш вклад может приносить пользу поколениям",
    finalText:
      "Один вклад сегодня может сохранить знания, здоровье и возможности на долгие годы.",
    start: "Начать свой вакф",
    footerText:
      "Благотворительный вакф-фонд для устойчивого социального воздействия в современном fintech-формате.",
  },
  en: {
    nav: ["Home", "Waqf", "Projects", "Transparency", "FAQ"],
    heroEyebrow: "Modern waqf under Islamic banking supervision",
    heroTitle: "Create Lasting Impact Through Waqf",
    heroText:
      "Your contribution becomes a sustainable endowment, with returns supporting schools, healthcare, and clean water for the community.",
    donate: "Donate Now",
    learn: "Learn About Waqf",
    contact: "Contact Us",
    trustTitle: "Trust, Shariah governance, and reporting in one system",
    trustText:
      "Our governance model is built around financial transparency, independent oversight, and Islamic finance principles.",
    whatTitle: "What is Waqf?",
    whatText:
      "Waqf is sustainable charity: capital is preserved while generated returns are distributed for long-term social benefit.",
    charity: "One-time charity",
    waqf: "Sustainable Waqf",
    charityText: "Relief arrives immediately, but the effect is usually limited to one cycle.",
    waqfText: "Capital keeps working, and profit returns to society for years.",
    statsTitle: "Impact in numbers",
    projectsTitle: "3 active projects",
    projectsText:
      "Each project is managed with a clear target, visible progress, and transparent reporting.",
    howTitle: "How your contribution works",
    whyTitle: "Why choose our foundation",
    financeKicker: "Financial control",
    financeTitle: "Manage your finances and accounts anywhere",
    financeText:
      "Keep funds, accounts, and daily financial activity under control in one clear workspace built for modern users.",
    financeCta: "Get started",
    testimonialsTitle: "Voices of trust",
    faqTitle: "Frequently asked questions",
    finalTitle: "Your Contribution Can Benefit Generations",
    finalText:
      "One contribution today can preserve knowledge, health, and opportunity for years ahead.",
    start: "Start Your Waqf",
    footerText:
      "A charitable waqf foundation for sustainable social impact with a modern fintech approach.",
  },
  uz: {
    nav: ["Bosh sahifa", "Vaqf", "Loyihalar", "Shaffoflik", "FAQ"],
    heroEyebrow: "Islom banki nazorati ostidagi zamonaviy vaqf",
    heroTitle: "Vaqf orqali doimiy ta'sir yarating",
    heroText:
      "Sizning hissangiz barqaror jamg'armaga aylanadi, daromadi esa maktablar, sog'liqni saqlash va toza suv loyihalariga yo'naltiriladi.",
    donate: "Xayriya qilish",
    learn: "Vaqfni o'rganish",
    contact: "Bog'lanish",
    trustTitle: "Ishonch, shariat boshqaruvi va hisobot bir tizimda",
    trustText:
      "Boshqaruv modeli moliyaviy shaffoflik, mustaqil nazorat va islom moliyasi tamoyillariga asoslanadi.",
    whatTitle: "Vaqf nima?",
    whatText:
      "Vaqf — barqaror xayriya: asosiy kapital saqlanadi, olingan daromad uzoq muddatli ijtimoiy foydaga sarflanadi.",
    charity: "Bir martalik xayriya",
    waqf: "Barqaror vaqf",
    charityText: "Yordam tez yetib boradi, ammo ta'sir odatda bir davr bilan cheklanadi.",
    waqfText: "Kapital ishlaydi, foyda esa yillar davomida jamiyatga qaytadi.",
    statsTitle: "Ta'sir raqamlarda",
    projectsTitle: "3 faol loyiha",
    projectsText:
      "Har bir loyiha aniq maqsad, ko'rinadigan progress va shaffof hisobot bilan boshqariladi.",
    howTitle: "Hissangiz qanday ishlaydi",
    whyTitle: "Nega bizning fond",
    financeKicker: "Moliya boshqaruvi",
    financeTitle: "Moliyangiz va hisoblaringizni istalgan joyda boshqaring",
    financeText:
      "Mablag'lar, hisoblar va moliyaviy harakatlarni zamonaviy foydalanuvchilar uchun qulay yagona muhitda nazorat qiling.",
    financeCta: "Boshlash",
    testimonialsTitle: "Ishonch hikoyalari",
    faqTitle: "Ko'p so'raladigan savollar",
    finalTitle: "Hissangiz avlodlarga foyda keltirishi mumkin",
    finalText:
      "Bugungi bitta hissa kelajak yillari uchun bilim, salomatlik va imkoniyat yaratadi.",
    start: "Vaqfingizni boshlang",
    footerText:
      "Zamonaviy fintech yondashuvi bilan barqaror ijtimoiy ta'sir uchun xayriya vaqf fondi.",
  },
  ar: {
    nav: ["الرئيسية", "الوقف", "المشاريع", "الشفافية", "الأسئلة"],
    heroEyebrow: "وقف حديث تحت إشراف مصرف إسلامي",
    heroTitle: "اصنع أثرا مستداما من خلال الوقف",
    heroText:
      "تتحول مساهمتك إلى أصل مستدام، وتوجه عوائده لدعم التعليم والرعاية الصحية والمياه النظيفة للمجتمع.",
    donate: "تبرع الآن",
    learn: "تعرف على الوقف",
    contact: "تواصل معنا",
    trustTitle: "الثقة والحوكمة الشرعية والتقارير في نظام واحد",
    trustText:
      "يعتمد نموذج الحوكمة على الشفافية المالية والرقابة المستقلة ومبادئ التمويل الإسلامي.",
    whatTitle: "ما هو الوقف؟",
    whatText:
      "الوقف صدقة مستدامة: يبقى الأصل محفوظا بينما توزع العوائد للمنفعة الاجتماعية طويلة الأمد.",
    charity: "صدقة لمرة واحدة",
    waqf: "وقف مستدام",
    charityText: "تصل المساعدة بسرعة، لكن أثرها غالبا يكون محدودا بدورة واحدة.",
    waqfText: "يستمر الأصل في العمل، وتعود الأرباح للمجتمع لسنوات.",
    statsTitle: "الأثر بالأرقام",
    projectsTitle: "3 مشاريع نشطة",
    projectsText:
      "يدار كل مشروع بهدف واضح وتقدم مرئي وتقارير شفافة.",
    howTitle: "كيف تعمل مساهمتك",
    whyTitle: "لماذا تختار مؤسستنا",
    financeKicker: "إدارة مالية",
    financeTitle: "أدر أموالك وحساباتك من أي مكان",
    financeText:
      "تابع الأموال والحسابات والحركة المالية اليومية في مساحة واضحة تناسب المستخدمين العصريين.",
    financeCta: "ابدأ الآن",
    testimonialsTitle: "أصوات الثقة",
    faqTitle: "الأسئلة الشائعة",
    finalTitle: "يمكن لمساهمتك أن تنفع أجيالا",
    finalText:
      "مساهمة واحدة اليوم يمكن أن تحفظ العلم والصحة والفرص لسنوات قادمة.",
    start: "ابدأ وقفك",
    footerText:
      "مؤسسة وقف خيرية للأثر الاجتماعي المستدام بمنهجية مالية إسلامية حديثة.",
  },
  fa: {
    nav: ["خانه", "وقف", "پروژه ها", "شفافیت", "پرسش ها"],
    heroEyebrow: "وقف مدرن تحت نظارت بانک اسلامی",
    heroTitle: "از طریق وقف اثری ماندگار بسازید",
    heroText:
      "مشارکت شما به یک سرمایه پایدار تبدیل می شود و بازده آن برای مدرسه، سلامت و آب پاک جامعه به کار می رود.",
    donate: "اکنون کمک کنید",
    learn: "درباره وقف بدانید",
    contact: "تماس با ما",
    trustTitle: "اعتماد، حاکمیت شرعی و گزارش دهی در یک سیستم",
    trustText:
      "مدل حاکمیت ما بر شفافیت مالی، نظارت مستقل و اصول مالی اسلامی بنا شده است.",
    whatTitle: "وقف چیست؟",
    whatText:
      "وقف یک نیکوکاری پایدار است: اصل سرمایه حفظ می شود و بازده آن برای منفعت اجتماعی بلندمدت توزیع می گردد.",
    charity: "کمک یک باره",
    waqf: "وقف پایدار",
    charityText: "کمک سریع می رسد، اما اثر آن معمولا محدود به یک دوره است.",
    waqfText: "سرمایه به کار ادامه می دهد و سود آن سال ها به جامعه بازمی گردد.",
    statsTitle: "اثرگذاری در اعداد",
    projectsTitle: "3 پروژه فعال",
    projectsText:
      "هر پروژه با هدف روشن، پیشرفت قابل مشاهده و گزارش دهی شفاف مدیریت می شود.",
    howTitle: "مشارکت شما چگونه کار می کند",
    whyTitle: "چرا بنیاد ما",
    financeKicker: "مدیریت مالی",
    financeTitle: "امور مالی و حساب های خود را از هرجا مدیریت کنید",
    financeText:
      "وجوه، حساب ها و فعالیت مالی روزانه را در یک فضای روشن و مناسب کاربران مدرن کنترل کنید.",
    financeCta: "شروع کنید",
    testimonialsTitle: "روایت های اعتماد",
    faqTitle: "پرسش های متداول",
    finalTitle: "مشارکت شما می تواند به نسل ها سود برساند",
    finalText:
      "یک مشارکت امروز می تواند دانش، سلامت و فرصت را برای سال های آینده حفظ کند.",
    start: "وقف خود را آغاز کنید",
    footerText:
      "بنیاد خیریه وقف برای اثر اجتماعی پایدار با رویکرد مدرن فین تک اسلامی.",
  },
};

const localizedData = {
  tg: {
    badges: [
      ["Назорати бонки исломӣ", "Идоракунии боварбахш"],
      ["Мутобиқ ба шариат", "Шӯрои назорати шаръӣ"],
      ["Ҳисоботи солона", "Маълумоти равшан"],
      ["Назорати мустақил", "Санҷиши мунтазам"],
    ],
    stats: [
      ["Маблағҳои ҷамъшуда", 1280000, "", "TJS"],
      ["Лоиҳаҳои фаъол", 3, ""],
      ["Бенефитсиарҳо", 18400, ""],
      ["Барномаҳои таълимӣ", 12, ""],
      ["Лоиҳаҳои тандурустӣ", 6, ""],
    ],
    bankFlow: {
      title: "Аз бонк ворид шуд",
      note: "Саҳми ҷудошуда аз даромади депозитҳои бонки исломӣ барои лоиҳаҳои вақф.",
      amount: 420000,
      target: 1000000,
      targetLabel: "Ҳадафи солона",
      sourceLabel: "Ҷараёни бонк",
    },
    projects: [
      ["Сохтмони мактабҳо", "Синфхонаҳои бехатар ва муҳити омӯзиши муосир.", "Ҷамъ шуд", "Ҳадаф", 68, "340K TJS", "500K TJS"],
      ["Беморхонаҳо", "Дастгирии таҷҳизот ва хизматрасонии аввалияи тиббӣ.", "Ҷамъ шуд", "Ҳадаф", 54, "270K TJS", "500K TJS"],
      ["Ворид намудани об", "Чоҳҳо, системаҳои обрасонӣ ва нигоҳдории доимӣ.", "Ҷамъ шуд", "Ҳадаф", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["Саҳм", "Сармоягузории исломӣ", "Даромад", "Тақсими иҷтимоӣ", "Фоидаи дарозмуддат"],
    benefits: ["Мутахассисони бонки исломӣ", "Мутобиқат ба шариат", "Ҳисоботи шаффоф", "Таъсири устувор", "Саҳмҳои бехатар"],
    testimonials: [
      ["Соҳиби тиҷорат", "Ман мехостам хайрияам танҳо як бор не, балки солҳои зиёд кор кунад. Ин модел хеле фаҳмо аст."],
      ["Донори инфиродӣ", "Пешрафти лоиҳаҳо ва ҳисобот ҳисси эътимод медиҳад."],
      ["Бенефитсиар", "Дастгирии таълимӣ барои фарзандони мо имконияти воқеӣ овард."],
    ],
    faqs: [
      ["Вақф чист?", "Вақф дороиест, ки барои манфиати ҷамъият нигоҳ дошта мешавад ва даромадаш ба корҳои хайр равона мегардад."],
      ["Оё саҳми ман бехатар аст?", "Саҳмҳо бо равандҳои муҳофизатӣ, назорати молиявӣ ва ҳисобот идора мешаванд."],
      ["Маблағҳо чӣ гуна сармоягузорӣ мешаванд?", "Танҳо дар доираи принсипҳои молияи исломӣ ва бо назорати шариат."],
      ["Таъсир чӣ гуна чен карда мешавад?", "Бо нишондиҳандаҳои лоиҳа, ҳисоботи даврӣ ва маълумоти бенефитсиарҳо."],
      ["Оё ширкатҳо метавонанд иштирок кунанд?", "Бале, барои бизнес ва шарикони корпоративӣ барномаҳои махсуси вақф пешбинӣ мешаванд."],
    ],
  },
  ru: {
    badges: [
      ["Надзор исламского банка", "Ответственное управление"],
      ["Шариатское соответствие", "Совет шариатского контроля"],
      ["Годовая отчетность", "Понятные финансовые данные"],
      ["Независимый надзор", "Регулярная проверка"],
    ],
    stats: [
      ["Собрано средств", 1280000, "", "TJS"],
      ["Активных проектов", 3, ""],
      ["Получателей помощи", 18400, ""],
      ["Образовательных программ", 12, ""],
      ["Медицинских проектов", 6, ""],
    ],
    bankFlow: {
      title: "Поступило от банка",
      note: "Выделенная доля дохода по депозитным продуктам исламского банка направляется в проекты вакфа.",
      amount: 420000,
      target: 1000000,
      targetLabel: "Годовая цель",
      sourceLabel: "Банковский поток",
    },
    projects: [
      ["Строительство школ", "Безопасные классы и современная образовательная среда.", "Собрано", "Цель", 68, "340K TJS", "500K TJS"],
      ["Больницы", "Поддержка оборудования и базовой медицинской помощи.", "Собрано", "Цель", 54, "270K TJS", "500K TJS"],
      ["Введение воды", "Колодцы, системы водоснабжения и долгосрочное обслуживание.", "Собрано", "Цель", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["Вклад", "Исламское инвестирование", "Доход", "Социальное распределение", "Долгосрочная польза"],
    benefits: ["Эксперты исламского банкинга", "Соответствие шариату", "Прозрачная отчетность", "Устойчивый эффект", "Безопасные взносы"],
    testimonials: [
      ["Владелец бизнеса", "Я хотел, чтобы благотворительность работала не один раз, а много лет. Эта модель очень понятная."],
      ["Частный донор", "Прогресс проектов и отчетность дают ощущение настоящего доверия."],
      ["Получатель помощи", "Образовательная поддержка дала нашим детям реальные возможности."],
    ],
    faqs: [
      ["Что такое вакф?", "Вакф — это актив, сохраненный для общественной пользы, доход от которого направляется на благотворительные цели."],
      ["Безопасен ли мой вклад?", "Взносы управляются через защитные процессы, финансовый контроль и отчетность."],
      ["Как инвестируются средства?", "Только в рамках принципов исламских финансов и под шариатским надзором."],
      ["Как измеряется воздействие?", "Через показатели проектов, периодические отчеты и данные по получателям помощи."],
      ["Могут ли участвовать компании?", "Да, для бизнеса и корпоративных партнеров могут быть подготовлены специальные вакф-программы."],
    ],
  },
  en: {
    badges: [
      ["Islamic Bank Supervision", "Responsible stewardship"],
      ["Shariah-Compliant", "Dedicated governance board"],
      ["Annual Reporting", "Clear financial disclosure"],
      ["Independent Oversight", "Regular review and control"],
    ],
    stats: [
      ["Total Funds Collected", 1280000, "", "TJS"],
      ["Active Waqf Projects", 3, ""],
      ["Beneficiaries Supported", 18400, ""],
      ["Educational Programs", 12, ""],
      ["Healthcare Projects", 6, ""],
    ],
    bankFlow: {
      title: "Received from bank",
      note: "A dedicated share from Islamic Bank deposit product income is directed to Waqf projects.",
      amount: 420000,
      target: 1000000,
      targetLabel: "Annual target",
      sourceLabel: "Bank flow",
    },
    projects: [
      ["School Construction", "Safe classrooms and modern learning environments.", "Collected", "Target", 68, "340K TJS", "500K TJS"],
      ["Hospitals", "Equipment support and essential healthcare access.", "Collected", "Target", 54, "270K TJS", "500K TJS"],
      ["Water Access", "Wells, water systems, and long-term maintenance.", "Collected", "Target", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["Contribution", "Islamic finance investment", "Profit generation", "Social distribution", "Long-term benefit"],
    benefits: ["Managed by Islamic Banking Experts", "Shariah Compliant", "Transparent Reporting", "Sustainable Impact", "Secure Contributions"],
    testimonials: [
      ["Business owner", "I wanted my giving to work beyond a single moment. The waqf model makes long-term impact clear."],
      ["Individual donor", "Seeing project progress and reporting gives me confidence that my contribution is handled carefully."],
      ["Beneficiary", "Education support opened real opportunity for our children and our neighborhood."],
    ],
    faqs: [
      ["What is Waqf?", "Waqf is an asset preserved for public benefit, with generated returns directed toward charitable and social projects."],
      ["Is my contribution secure?", "Contributions are handled through protected processes, financial controls, and transparent reporting."],
      ["How are funds invested?", "Funds are invested only according to Islamic finance principles and Shariah governance."],
      ["How is impact measured?", "Impact is measured through project indicators, periodic reports, and beneficiary data."],
      ["Can businesses participate?", "Yes, businesses and corporate partners can support dedicated waqf programs."],
    ],
  },
  uz: {
    badges: [
      ["Islom banki nazorati", "Mas'uliyatli boshqaruv"],
      ["Shariatga muvofiq", "Maxsus nazorat kengashi"],
      ["Yillik hisobot", "Aniq moliyaviy ochiqlik"],
      ["Mustaqil nazorat", "Doimiy tekshiruv"],
    ],
    stats: [
      ["Jamlangan mablag'", 1280000, "", "TJS"],
      ["Faol vaqf loyihalari", 3, ""],
      ["Qo'llab-quvvatlanganlar", 18400, ""],
      ["Ta'lim dasturlari", 12, ""],
      ["Sog'liqni saqlash loyihalari", 6, ""],
    ],
    bankFlow: {
      title: "Bankdan kelib tushdi",
      note: "Islom banki depozit mahsulotlari daromadidan ajratilgan ulush vaqf loyihalariga yo'naltiriladi.",
      amount: 420000,
      target: 1000000,
      targetLabel: "Yillik maqsad",
      sourceLabel: "Bank oqimi",
    },
    projects: [
      ["Maktablar qurilishi", "Xavfsiz sinflar va zamonaviy ta'lim muhiti.", "Yig'ildi", "Maqsad", 68, "340K TJS", "500K TJS"],
      ["Shifoxonalar", "Uskunalar va asosiy tibbiy xizmatni qo'llab-quvvatlash.", "Yig'ildi", "Maqsad", 54, "270K TJS", "500K TJS"],
      ["Suv ta'minoti", "Quduqlar, suv tizimlari va uzoq muddatli xizmat.", "Yig'ildi", "Maqsad", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["Hissa", "Islomiy investitsiya", "Foyda", "Ijtimoiy taqsimot", "Uzoq muddatli manfaat"],
    benefits: ["Islom banki ekspertlari", "Shariatga muvofiq", "Shaffof hisobot", "Barqaror ta'sir", "Xavfsiz hissalar"],
    testimonials: [
      ["Biznes egasi", "Xayriyam bir martalik emas, yillar davomida foyda keltirishini xohladim. Bu model aniq."],
      ["Shaxsiy donor", "Loyiha progressi va hisobot ishonch beradi."],
      ["Foyda oluvchi", "Ta'lim yordami farzandlarimiz uchun haqiqiy imkoniyat ochdi."],
    ],
    faqs: [
      ["Vaqf nima?", "Vaqf jamoat foydasi uchun saqlanadigan aktiv bo'lib, daromadi xayriya loyihalariga yo'naltiriladi."],
      ["Hissam xavfsizmi?", "Hissalar himoyalangan jarayonlar, moliyaviy nazorat va hisobot orqali boshqariladi."],
      ["Mablag'lar qanday investitsiya qilinadi?", "Faqat islom moliyasi tamoyillari va shariat nazorati asosida."],
      ["Ta'sir qanday o'lchanadi?", "Loyiha ko'rsatkichlari, davriy hisobotlar va foyda oluvchilar ma'lumotlari bilan."],
      ["Kompaniyalar qatnasha oladimi?", "Ha, biznes va korporativ hamkorlar uchun maxsus vaqf dasturlari bo'lishi mumkin."],
    ],
  },
  ar: {
    badges: [
      ["إشراف مصرف إسلامي", "إدارة مسؤولة"],
      ["متوافق مع الشريعة", "هيئة حوكمة شرعية"],
      ["تقارير سنوية", "إفصاح مالي واضح"],
      ["رقابة مستقلة", "مراجعة منتظمة"],
    ],
    stats: [
      ["إجمالي الأموال", 1280000, "", "TJS"],
      ["مشاريع الوقف النشطة", 3, ""],
      ["المستفيدون", 18400, ""],
      ["برامج التعليم", 12, ""],
      ["مشاريع الصحة", 6, ""],
    ],
    bankFlow: {
      title: "الوارد من البنك",
      note: "توجه حصة مخصصة من عوائد منتجات الودائع في المصرف الإسلامي إلى مشاريع الوقف.",
      amount: 420000,
      target: 1000000,
      targetLabel: "الهدف السنوي",
      sourceLabel: "تدفق البنك",
    },
    projects: [
      ["بناء المدارس", "فصول آمنة وبيئة تعليمية حديثة.", "تم جمعه", "الهدف", 68, "340K TJS", "500K TJS"],
      ["المستشفيات", "دعم المعدات والوصول إلى الرعاية الأساسية.", "تم جمعه", "الهدف", 54, "270K TJS", "500K TJS"],
      ["إدخال المياه", "آبار وأنظمة مياه وصيانة طويلة الأمد.", "تم جمعه", "الهدف", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["المساهمة", "استثمار إسلامي", "توليد الربح", "توزيع اجتماعي", "منفعة مستدامة"],
    benefits: ["خبراء مصرفية إسلامية", "متوافق مع الشريعة", "تقارير شفافة", "أثر مستدام", "مساهمات آمنة"],
    testimonials: [
      ["صاحب عمل", "أردت أن يستمر عطائي لسنوات لا للحظة واحدة. نموذج الوقف واضح ومطمئن."],
      ["متبرع فردي", "رؤية تقدم المشاريع والتقارير تمنحني ثقة حقيقية."],
      ["مستفيد", "دعم التعليم فتح فرصة حقيقية لأطفالنا ومجتمعنا."],
    ],
    faqs: [
      ["ما هو الوقف؟", "الوقف أصل محفوظ للمنفعة العامة، وتوجه عوائده إلى المشاريع الخيرية والاجتماعية."],
      ["هل مساهمتي آمنة؟", "تدار المساهمات عبر عمليات محمية ورقابة مالية وتقارير شفافة."],
      ["كيف تستثمر الأموال؟", "تستثمر وفق مبادئ التمويل الإسلامي وتحت الحوكمة الشرعية."],
      ["كيف يقاس الأثر؟", "يقاس عبر مؤشرات المشاريع والتقارير الدورية وبيانات المستفيدين."],
      ["هل يمكن للشركات المشاركة؟", "نعم، يمكن للشركات والشركاء دعم برامج وقف مخصصة."],
    ],
  },
  fa: {
    badges: [
      ["نظارت بانک اسلامی", "امانت داری مسئولانه"],
      ["مطابق با شریعت", "هیئت حاکمیت شرعی"],
      ["گزارش سالانه", "شفافیت مالی روشن"],
      ["نظارت مستقل", "بازبینی و کنترل منظم"],
    ],
    stats: [
      ["کل وجوه جمع آوری شده", 1280000, "", "TJS"],
      ["پروژه های فعال وقف", 3, ""],
      ["افراد حمایت شده", 18400, ""],
      ["برنامه های آموزشی", 12, ""],
      ["پروژه های سلامت", 6, ""],
    ],
    bankFlow: {
      title: "دریافتی از بانک",
      note: "سهم مشخصی از درآمد محصولات سپرده در بانک اسلامی به پروژه های وقف اختصاص می یابد.",
      amount: 420000,
      target: 1000000,
      targetLabel: "هدف سالانه",
      sourceLabel: "جریان بانک",
    },
    projects: [
      ["ساخت مدارس", "کلاس های امن و محیط آموزشی مدرن.", "جمع آوری شده", "هدف", 68, "340K TJS", "500K TJS"],
      ["بیمارستان ها", "حمایت از تجهیزات و دسترسی به خدمات درمانی ضروری.", "جمع آوری شده", "هدف", 54, "270K TJS", "500K TJS"],
      ["آبرسانی", "چاه ها، سیستم های آب و نگهداری بلندمدت.", "جمع آوری شده", "هدف", 76, "190K TJS", "250K TJS"],
    ],
    steps: ["مشارکت", "سرمایه گذاری مالی اسلامی", "تولید سود", "توزیع اجتماعی", "منفعت بلندمدت"],
    benefits: ["مدیریت توسط متخصصان بانکداری اسلامی", "مطابق با شریعت", "گزارش دهی شفاف", "اثر پایدار", "مشارکت امن"],
    testimonials: [
      ["صاحب کسب و کار", "می خواستم کمک من فقط برای یک لحظه نباشد و سال ها اثر بگذارد. مدل وقف این موضوع را روشن می کند."],
      ["نیکوکار فردی", "دیدن پیشرفت پروژه ها و گزارش ها به من اطمینان می دهد که کمکم با دقت مدیریت می شود."],
      ["بهره مند", "حمایت آموزشی برای فرزندان ما و محله ما فرصت واقعی ایجاد کرد."],
    ],
    faqs: [
      ["وقف چیست؟", "وقف دارایی ای است که برای منفعت عمومی حفظ می شود و بازده آن به پروژه های خیریه و اجتماعی اختصاص می یابد."],
      ["آیا مشارکت من امن است؟", "مشارکت ها از طریق فرآیندهای محافظت شده، کنترل مالی و گزارش دهی شفاف مدیریت می شوند."],
      ["وجوه چگونه سرمایه گذاری می شوند؟", "وجوه فقط مطابق اصول مالی اسلامی و تحت حاکمیت شرعی سرمایه گذاری می شوند."],
      ["اثرگذاری چگونه اندازه گیری می شود؟", "اثرگذاری با شاخص های پروژه، گزارش های دوره ای و داده های بهره مندان سنجیده می شود."],
      ["آیا کسب و کارها می توانند مشارکت کنند؟", "بله، کسب و کارها و شرکای سازمانی می توانند از برنامه های اختصاصی وقف حمایت کنند."],
    ],
  },
};

const navTargets = ["home", "waqf", "projects", "transparency", "faq"];
const iconSet = [Landmark, ShieldCheck, FileCheck2, BadgeCheck];
const projectIcons = [GraduationCap, Stethoscope, Droplets];
const benefitIcons = [Banknote, ShieldCheck, BarChart3, HeartHandshake, ShieldCheck];

const shariahLabels = {
  en: "Shariah guided",
  ru: "Шариатский надзор",
  ar: "حوكمة شرعية",
  fa: "حاکمیت شرعی",
  uz: "Shariat nazorati",
  tg: "Назорати шариат",
};

const allocationLabels = {
  en: "Impact allocation",
  ru: "Распределение фокуса",
  ar: "توزيع الأثر",
  fa: "توزیع اثر",
  uz: "Ta'sir taqsimoti",
  tg: "Тақсими таъсир",
};

function useCounter(target, active) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let frame = 0;
    const totalFrames = 80;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / 1500, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      frame += 1;
      if (progress < 1 && frame < totalFrames * 2) requestAnimationFrame(tick);
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, target]);

  return value;
}

function CountUp({ value, prefix = "", suffix = "", active }) {
  const count = useCounter(value, active);
  return (
    <span>
      {prefix}
      {count.toLocaleString("en-US")}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}

function useVisible() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const activeLanguage = languages.find((item) => item.code === lang);
  const t = copy[lang];
  const data = localizedData[lang];
  const dir = activeLanguage?.dir || "ltr";
  const [statsRef, statsVisible] = useVisible();

  const allocation = useMemo(
    () => [
      { label: data.projects[0][0], value: 42 },
      { label: data.projects[1][0], value: 31 },
      { label: data.projects[2][0], value: 27 },
    ],
    [data.projects]
  );

  const bankFlowProgress = Math.min(
    Math.round((data.bankFlow.amount / data.bankFlow.target) * 100),
    100
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [dir, lang]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onMove = (event) => {
      setPointer({
        x: (event.clientX / window.innerWidth - 0.5) * 14,
        y: (event.clientY / window.innerHeight - 0.5) * 14,
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const parallaxStyle = {
    "--scroll": `${Math.min(scrollY * 0.08, 90)}px`,
    "--mouse-x": `${pointer.x}px`,
    "--mouse-y": `${pointer.y}px`,
  };

  const selectLanguage = (code) => {
    setLang(code);
    setMenuOpen(false);
    setLanguageOpen(false);
  };

  return (
    <div className={`app lang-${lang}`} dir={dir}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={brand}>
          <span className="brand-mark" aria-hidden="true">
            <img src="/assets/logo_waqf.png" alt="" />
          </span>
          <span>{brand}</span>
        </a>

        <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Primary navigation">
          {t.nav.map((item, index) => (
            <a key={item} href={`#${navTargets[index]}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className={`language-switcher ${languageOpen ? "open" : ""}`}>
            <button
              className="language-trigger"
              type="button"
              onClick={() => setLanguageOpen((value) => !value)}
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              aria-label="Language selector"
            >
              <img className="flag-image" src={activeLanguage.flag} alt="" aria-hidden="true" />
              <span>{activeLanguage.menuLabel}</span>
              <ChevronDown size={20} />
            </button>
            <div className="language-menu" role="listbox" aria-label="Language selector">
              {languages.map((item) => (
                <button
                  className={lang === item.code ? "active" : ""}
                  key={item.code}
                  type="button"
                  onClick={() => selectLanguage(item.code)}
                  role="option"
                  aria-selected={lang === item.code}
                >
                  <img className="flag-image" src={item.flag} alt="" aria-hidden="true" />
                  <span>{item.menuLabel}</span>
                </button>
              ))}
            </div>
          </div>
          <a className="nav-cta" href="#projects">
            {t.donate}
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home" style={parallaxStyle}>
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <ShieldCheck size={18} />
                {t.heroEyebrow}
              </div>
              <h1>{t.heroTitle}</h1>
              <p>{t.heroText}</p>
              <div className="hero-actions">
                <a className="primary-button" href="#projects">
                  {t.donate}
                  <ArrowRight size={18} />
                </a>
                <a className="secondary-button" href="#waqf">
                  {t.learn}
                </a>
              </div>
              <div className="hero-metrics" aria-label="Foundation highlights">
                <span>
                  <strong>3</strong>
                  {t.projectsTitle}
                </span>
                <span>
                  <strong>100%</strong>
                  {shariahLabels[lang]}
                </span>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <img src="/assets/waqf-hero.png" alt="" />
            </div>
          </div>
        </section>

        <section className="trust section-shell" id="transparency">
          <div className="section-heading">
            <span className="section-kicker">{t.nav[3]}</span>
            <h2>{t.trustTitle}</h2>
            <p>{t.trustText}</p>
          </div>

          <div className="trust-grid">
            {data.badges.map(([title, desc], index) => {
              const Icon = iconSet[index];
              return (
                <article className="trust-card" key={title}>
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="waqf section-shell" id="waqf">
          <div className="waqf-grid">
            <div className="section-heading left waqf-intro-card">
              <span className="section-kicker">{t.nav[1]}</span>
              <h2>{t.whatTitle}</h2>
              <p>{t.whatText}</p>
            </div>

            <div className="comparison-card">
              <div>
                <span className="mini-label">{t.charity}</span>
                <p>{t.charityText}</p>
              </div>
              <div className="comparison-divider" />
              <div>
                <span className="mini-label active">{t.waqf}</span>
                <p>{t.waqfText}</p>
              </div>
            </div>
          </div>

          <div className="flow-panel">
            {[
              [Users, "Donor"],
              [HandCoins, "Waqf Fund"],
              [Landmark, "Investment"],
              [TrendingUp, "Profit"],
              [HeartHandshake, "Social Projects"],
            ].map(([Icon, label], index) => (
              <div className="flow-step" key={label}>
                <div className="flow-icon">
                  <Icon size={22} />
                </div>
                <span>{data.steps[index] || label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stats section-shell" ref={statsRef}>
          <div className="section-heading">
            <span className="section-kicker">Dashboard</span>
            <h2>{t.statsTitle}</h2>
          </div>

          <div className="stats-layout">
            <div className="stats-grid">
              {data.stats.map(([label, value, prefix, suffix]) => (
                <article className={`stat-card ${prefix || suffix ? "stat-card-wide" : ""}`} key={label}>
                  <span className="stat-value">
                    <CountUp value={value} prefix={prefix} suffix={suffix} active={statsVisible} />
                  </span>
                  <p>{label}</p>
                </article>
              ))}
            </div>

            <div className="dashboard-side">
              <article className="bank-flow-card" style={{ "--bank-progress": `${bankFlowProgress}%` }}>
                <div className="bank-flow-bg" aria-hidden="true" />
                <div className="bank-flow-content">
                  <div className="bank-flow-topline">
                    <span>
                      <Banknote size={18} />
                      {data.bankFlow.sourceLabel}
                    </span>
                    <strong>{bankFlowProgress}%</strong>
                  </div>
                  <h3>{data.bankFlow.title}</h3>
                  <div className="bank-flow-amount">
                    <CountUp value={data.bankFlow.amount} suffix="TJS" active={statsVisible} />
                  </div>
                  <p>{data.bankFlow.note}</p>
                  <div className="bank-flow-meter" aria-label={`${bankFlowProgress}%`}>
                    <span />
                  </div>
                  <div className="bank-flow-target">
                    <span>{data.bankFlow.targetLabel}</span>
                    <strong>{data.bankFlow.target.toLocaleString("en-US")} TJS</strong>
                  </div>
                </div>
              </article>

              <div className="allocation-card">
                <div className="allocation-header">
                  <BarChart3 size={22} />
                  <span>{allocationLabels[lang]}</span>
                </div>
                {allocation.map((item) => (
                  <div className="allocation-row" key={item.label}>
                    <div>
                      <span>{item.label}</span>
                      <strong>{item.value}%</strong>
                    </div>
                    <div className="allocation-bar">
                      <span style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="section-heading">
            <span className="section-kicker">{t.nav[2]}</span>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsText}</p>
          </div>

          <div className="project-grid">
            {data.projects.map((project, index) => {
              const Icon = projectIcons[index];
              return (
                <article className="project-card" key={project[0]}>
                  <div className={`project-image project-${index + 1}`}>
                    <Icon size={42} />
                  </div>
                  <div className="project-body">
                    <h3>{project[0]}</h3>
                    <p>{project[1]}</p>
                    <div className="progress-top">
                      <span>{project[2]} {project[5]}</span>
                      <strong>{project[6]}</strong>
                    </div>
                    <div className="progress-bar" aria-label={`${project[4]}%`}>
                      <span style={{ width: `${project[4]}%` }} />
                    </div>
                    <button className="card-button" type="button">
                      {t.donate}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="timeline section-shell">
          <div className="section-heading">
            <span className="section-kicker">Process</span>
            <h2>{t.howTitle}</h2>
          </div>

          <div className="timeline-track">
            {data.steps.map((step, index) => (
              <article className="timeline-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta section-shell">
          <div className="cta-panel">
            <div>
              <span className="section-kicker">Waqf</span>
              <h2>{t.finalTitle}</h2>
              <p>{t.finalText}</p>
            </div>
            <div className="cta-actions">
              <a className="primary-button" href="#projects">
                {t.start}
                <ArrowRight size={18} />
              </a>
              <a className="secondary-button light" href="mailto:info@waqf.foundation">
                {t.contact}
              </a>
            </div>
          </div>
        </section>

        <section className="benefits section-shell">
          <div className="section-heading">
            <span className="section-kicker">Why</span>
            <h2>{t.whyTitle}</h2>
          </div>

          <div className="benefit-grid">
            {data.benefits.map((benefit, index) => {
              const Icon = benefitIcons[index];
              return (
                <article className="benefit-card" key={benefit}>
                  <Icon size={24} />
                  <h3>{benefit}</h3>
                </article>
              );
            })}
          </div>
        </section>

        <section className="finance-banner" aria-labelledby="finance-banner-title">
          <video
            className="finance-banner-video"
            src="/assets/promo_bank.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
          <div className="finance-banner-content">
            <span className="section-kicker">{t.financeKicker}</span>
            <h2 id="finance-banner-title">{t.financeTitle}</h2>
            <p>{t.financeText}</p>
            <a className="primary-button" href="#projects">
              {t.financeCta}
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="testimonials section-shell">
          <div className="section-heading">
            <span className="section-kicker">Stories</span>
            <h2>{t.testimonialsTitle}</h2>
          </div>

          <div className="testimonial-grid">
            {data.testimonials.map(([role, quote], index) => (
              <article className="testimonial-card" key={role}>
                <div className="avatar">{role.charAt(0)}</div>
                <p>{quote}</p>
                <span>{role}</span>
                <div className="rating" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <span key={`${index}-${star}`} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq section-shell" id="faq">
          <div className="section-heading">
            <span className="section-kicker">FAQ</span>
            <h2>{t.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {data.faqs.map(([question, answer], index) => (
              <article className={`faq-item ${faqOpen === index ? "open" : ""}`} key={question}>
                <button type="button" onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}>
                  <span>{question}</span>
                  <ChevronDown size={20} />
                </button>
                <div className="faq-answer">
                  <p>{answer}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a className="brand" href="#home" aria-label={brand}>
            <span className="brand-mark" aria-hidden="true">
              <img src="/assets/logo_waqf.png" alt="" />
            </span>
            <span>{brand}</span>
          </a>
          <p>{t.footerText}</p>
        </div>
        <div className="footer-links">
          <a href="#waqf">{t.nav[1]}</a>
          <a href="#projects">{t.nav[2]}</a>
          <a href="#transparency">{t.nav[3]}</a>
          <a href="#faq">{t.nav[4]}</a>
        </div>
        <div className="footer-contact">
          <span>
            <Phone size={16} />
            +992 000 00 00 00
          </span>
          <span>
            <Mail size={16} />
            info@waqf.foundation
          </span>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
