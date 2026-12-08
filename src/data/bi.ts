export interface BILayer {
  id: string;
  fa: string;
  en: string;
  description: string;
  components: string[];
  tools: string[];
  color: string;
}

export const biStack: BILayer[] = [
  {
    id: "sources",
    fa: "منابع داده",
    en: "Data Sources",
    description: "خاستگاه داده: سیستم‌های تراکنشی سازمان و منابع بیرونی؛ ساخت‌یافته، نیمه‌ساخت‌یافته و بدون ساختار.",
    components: ["ERP / CRM / SCM", "پایگاه‌های عملیاتی (OLTP)", "لاگ‌ها و سنسورها (IoT)", "رسانه‌های اجتماعی و وب", "داده‌های باز و خارجی"],
    tools: ["SAP", "Oracle", "PostgreSQL", "APIs"],
    color: "from-sky-400 to-cyan-300",
  },
  {
    id: "integration",
    fa: "یکپارچه‌سازی داده",
    en: "Data Integration (ETL/ELT)",
    description: "استخراج، پاک‌سازی، تبدیل و بارگذاری؛ جایی که کیفیت داده و حاکمیت داده تضمین می‌شود.",
    components: ["Extract–Transform–Load", "پروفایل‌سازی و پاک‌سازی داده", "مدیریت داده‌های اصلی (MDM)", "کاتالوگ و تبار داده", "ناحیه مرحله‌بندی (Staging)"],
    tools: ["SSIS", "Talend", "Apache Airflow", "dbt", "Informatica"],
    color: "from-blue-400 to-sky-400",
  },
  {
    id: "storage",
    fa: "ذخیره‌سازی تحلیلی",
    en: "Data Warehouse / Lake / Lakehouse",
    description: "مخزن یکپارچه، موضوع‌محور، زمان‌متغیر و پایدار (تعریف اینمون)؛ مدل‌سازی ابعادی کیمبال و معماری‌های نوین.",
    components: ["انبار داده سازمانی (EDW)", "بازارهای داده (Data Marts)", "دریاچه داده", "Lakehouse", "Data Vault"],
    tools: ["Snowflake", "BigQuery", "Redshift", "Databricks", "SQL Server"],
    color: "from-blue-500 to-blue-400",
  },
  {
    id: "analysis",
    fa: "تحلیل و مدل‌سازی",
    en: "OLAP, Data Mining & ML",
    description: "از پرسش‌های «چه اتفاقی افتاد» تا «چه اتفاقی خواهد افتاد» و «چه باید کرد».",
    components: ["مکعب OLAP و MDX/DAX", "داده‌کاوی (طبقه‌بندی، خوشه‌بندی، انجمنی)", "یادگیری ماشین و پیش‌بینی", "متن‌کاوی و NLP", "بهینه‌سازی و شبیه‌سازی"],
    tools: ["SSAS", "Python / R", "RapidMiner", "Spark MLlib", "KNIME"],
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: "presentation",
    fa: "ارائه و مصورسازی",
    en: "Dashboards & Visualization",
    description: "لایه‌ای که مدیر می‌بیند: داشبورد، گزارش، هشدار، کارت امتیازی و داستان داده.",
    components: ["داشبوردهای راهبردی/تاکتیکی/عملیاتی", "گزارش‌های Ad-hoc", "کارت امتیازی متوازن", "هشدارها و پایش KPI", "BI سلف‌سرویس"],
    tools: ["Power BI", "Tableau", "Qlik Sense", "Looker", "Metabase"],
    color: "from-violet-500 to-indigo-500",
  },
  {
    id: "decision",
    fa: "تصمیم و اقدام",
    en: "Decision & Action",
    description: "هدف غایی: تصمیم بهتر، سریع‌تر و داده‌محور؛ و بازخورد به سیستم (حلقه بسته).",
    components: ["تصمیم‌گیری داده‌محور", "سیستم‌های پشتیبان تصمیم", "تحلیلگری تجویزی", "اتوماسیون تصمیم", "مدیریت عملکرد سازمانی"],
    tools: ["AHP/TOPSIS", "Optimization Solvers", "RPA", "Decision Intelligence"],
    color: "from-fuchsia-500 to-violet-500",
  },
];

export interface Theory {
  name: string;
  fa: string;
  authors: string;
  year: string;
  core: string;
  useInBI: string;
}

export const isTheories: Theory[] = [
  {
    name: "Technology Acceptance Model (TAM)",
    fa: "مدل پذیرش فناوری",
    authors: "Fred Davis",
    year: "1989",
    core: "سودمندی ادراک‌شده و سهولت استفاده ادراک‌شده، نگرش و قصد استفاده را تعیین می‌کنند.",
    useInBI: "تبیین پذیرش داشبوردها و ابزارهای BI سلف‌سرویس توسط مدیران.",
  },
  {
    name: "UTAUT / UTAUT2",
    fa: "نظریه یکپارچه پذیرش و کاربرد فناوری",
    authors: "Venkatesh et al.",
    year: "2003 / 2012",
    core: "انتظار عملکرد، انتظار تلاش، نفوذ اجتماعی و شرایط تسهیل‌گر با تعدیل‌گرهای جمعیت‌شناختی.",
    useInBI: "مطالعه پذیرش سازمانی تحلیلگری و هوش مصنوعی در سطح فردی.",
  },
  {
    name: "DeLone & McLean IS Success Model",
    fa: "مدل موفقیت سیستم‌های اطلاعاتی",
    authors: "DeLone & McLean",
    year: "1992 / 2003",
    core: "کیفیت سیستم، کیفیت اطلاعات و کیفیت خدمت → استفاده و رضایت → منافع خالص.",
    useInBI: "چارچوب استاندارد ارزیابی موفقیت پروژه‌های BI و انبار داده.",
  },
  {
    name: "Resource-Based View & Dynamic Capabilities",
    fa: "دیدگاه منبع‌محور و قابلیت‌های پویا",
    authors: "Barney; Teece, Pisano & Shuen",
    year: "1991; 1997",
    core: "منابع ارزشمند، کمیاب، تقلیدناپذیر و سازمان‌یافته (VRIO) مزیت رقابتی می‌آفرینند؛ قابلیت‌های پویا امکان بازپیکربندی آن‌ها را می‌دهد.",
    useInBI: "مفهوم‌پردازی «قابلیت تحلیلگری کلان‌داده» به‌عنوان منبع مزیت رقابتی.",
  },
  {
    name: "Task-Technology Fit (TTF)",
    fa: "تناسب وظیفه–فناوری",
    authors: "Goodhue & Thompson",
    year: "1995",
    core: "عملکرد زمانی بهبود می‌یابد که قابلیت‌های فناوری با نیازهای وظیفه منطبق باشد.",
    useInBI: "تبیین اثر تناسب ابزار تحلیلی با نوع تصمیم بر عملکرد تصمیم‌گیرنده.",
  },
  {
    name: "Socio-technical Systems & Sociomateriality",
    fa: "سیستم‌های اجتماعی–فنی و اجتماعی–مادیّت",
    authors: "Trist & Bamforth; Orlikowski",
    year: "1951; 2007",
    core: "فناوری و سازمان به‌طور متقابل یکدیگر را شکل می‌دهند و از هم جدایی‌ناپذیرند.",
    useInBI: "درک اینکه چگونه الگوریتم‌ها و داشبوردها عمل مدیریتی را بازتعریف می‌کنند.",
  },
  {
    name: "Design Science Research",
    fa: "پژوهش علم طراحی",
    authors: "Hevner et al.; Peffers et al.",
    year: "2004; 2007",
    core: "دانش از طریق ساخت و ارزیابی مصنوعات نوآورانه (مدل، روش، نمونه) تولید می‌شود.",
    useInBI: "روش‌شناسی اصلی رساله‌هایی که مدل تحلیلی، چارچوب یا سیستم BI می‌سازند.",
  },
  {
    name: "Information Processing Theory",
    fa: "نظریه پردازش اطلاعات سازمانی",
    authors: "Galbraith; Tushman & Nadler",
    year: "1974; 1978",
    core: "سازمان باید ظرفیت پردازش اطلاعات خود را با عدم‌قطعیت وظیفه هم‌تراز کند.",
    useInBI: "توجیه نظری سرمایه‌گذاری در BI به‌مثابه افزایش ظرفیت پردازش اطلاعات.",
  },
];

export interface Thinker {
  name: string;
  fa: string;
  contribution: string;
  work: string;
}

export const thinkers: Thinker[] = [
  { name: "Herbert A. Simon", fa: "هربرت سایمون", contribution: "عقلانیت محدود، مدل تصمیم‌گیری سه‌مرحله‌ای؛ پدر فکری DSS و BI", work: "Administrative Behavior; The Sciences of the Artificial" },
  { name: "Bill Inmon", fa: "بیل اینمون", contribution: "پدر انبار داده؛ معماری بالا به پایین و Corporate Information Factory", work: "Building the Data Warehouse" },
  { name: "Ralph Kimball", fa: "رالف کیمبال", contribution: "مدل‌سازی ابعادی، طرح ستاره، معماری Bus", work: "The Data Warehouse Toolkit" },
  { name: "Edgar F. Codd", fa: "ادگار کاد", contribution: "مدل رابطه‌ای و ابداع اصطلاح OLAP (۱۹۹۳)", work: "A Relational Model of Data for Large Shared Data Banks" },
  { name: "Howard Dresner", fa: "هاوارد درسنر", contribution: "رواج اصطلاح Business Intelligence در گارتنر (۱۹۸۹)", work: "Gartner Research Notes" },
  { name: "Thomas H. Davenport", fa: "توماس دیونپورت", contribution: "رقابت بر پایه تحلیلگری؛ مدل بلوغ DELTA", work: "Competing on Analytics" },
  { name: "Ramesh Sharda & Dursun Delen", fa: "رامش شاردا و دورسون دلن", contribution: "نویسندگان کتاب مرجع BI/DSS چند دهه اخیر", work: "Analytics, Data Science & AI: Systems for Decision Support" },
  { name: "Foster Provost", fa: "فاستر پرووست", contribution: "تفکر داده‌تحلیلی برای مدیران", work: "Data Science for Business" },
  { name: "Stephen Few & Edward Tufte", fa: "استیون فیو و ادوارد تافتی", contribution: "اصول طراحی داشبورد و مصورسازی کمّی", work: "Information Dashboard Design; The Visual Display of Quantitative Information" },
  { name: "Wil van der Aalst", fa: "ویل فان در آلست", contribution: "پدر فرآیندکاوی؛ پیوند BPM و علم داده", work: "Process Mining: Data Science in Action" },
  { name: "Hsinchun Chen", fa: "هسین‌چون چن", contribution: "چارچوب BI&A 1.0 / 2.0 / 3.0", work: "BI and Analytics: From Big Data to Big Impact (MISQ 2012)" },
  { name: "Erik Brynjolfsson", fa: "اریک برینیولفسون", contribution: "اقتصاد اطلاعات، پارادوکس بهره‌وری، تصمیم‌گیری داده‌محور و بهره‌وری", work: "Strength in Numbers (2011); The Second Machine Age" },
];

export interface Journal {
  name: string;
  abbr: string;
  focus: string;
  tier: string;
}

export const journals: Journal[] = [
  { name: "MIS Quarterly", abbr: "MISQ", focus: "برترین نشریه سیستم‌های اطلاعاتی؛ نظریه‌پردازی و روش‌شناسی", tier: "Basket of 8" },
  { name: "Information Systems Research", abbr: "ISR", focus: "پژوهش کمّی و مدل‌سازی پیشرفته در IS", tier: "Basket of 8" },
  { name: "Journal of Management Information Systems", abbr: "JMIS", focus: "کاربردهای مدیریتی IS، تحلیلگری و DSS", tier: "Basket of 8" },
  { name: "Journal of the AIS", abbr: "JAIS", focus: "نظریه و روش‌شناسی؛ علم طراحی", tier: "Basket of 8" },
  { name: "European Journal of Information Systems", abbr: "EJIS", focus: "دیدگاه اروپایی، پژوهش کیفی و تفسیری", tier: "Basket of 8" },
  { name: "Journal of Strategic Information Systems", abbr: "JSIS", focus: "استراتژی IT، هم‌راستایی و تحول دیجیتال", tier: "Basket of 8" },
  { name: "Decision Support Systems", abbr: "DSS", focus: "خانه اصلی پژوهش‌های BI، DSS و تحلیلگری", tier: "Q1 — BI Core" },
  { name: "Information & Management", abbr: "I&M", focus: "کاربردهای سازمانی IS و BI", tier: "Q1 — BI Core" },
  { name: "Expert Systems with Applications", abbr: "ESWA", focus: "کاربردهای یادگیری ماشین و سیستم‌های هوشمند", tier: "Q1 — BI Core" },
  { name: "International Journal of Information Management", abbr: "IJIM", focus: "کلان‌داده، تحول دیجیتال، مدیریت اطلاعات", tier: "Q1 — BI Core" },
  { name: "Technological Forecasting & Social Change", abbr: "TFSC", focus: "فناوری‌های نوظهور، پذیرش و آینده‌نگاری", tier: "Q1" },
  { name: "Social Network Analysis and Mining / Social Networks", abbr: "SNAM", focus: "تحلیل شبکه‌های اجتماعی و علم شبکه", tier: "Q1/Q2" },
];

export interface Competency {
  area: string;
  fa: string;
  items: string[];
  icon: string;
}

export const competencies: Competency[] = [
  {
    area: "Data & Engineering",
    fa: "داده و مهندسی",
    icon: "🗄️",
    items: ["SQL پیشرفته و مدل‌سازی ابعادی", "طراحی ETL و خط لوله داده", "معماری انبار داده / Lakehouse", "حاکمیت و کیفیت داده"],
  },
  {
    area: "Analytics & Modeling",
    fa: "تحلیل و مدل‌سازی",
    icon: "📈",
    items: ["آمار استنباطی و چندمتغیره", "یادگیری ماشین نظارت‌شده و بدون نظارت", "تحلیل شبکه و متن‌کاوی", "تصمیم‌گیری چندمعیاره و بهینه‌سازی"],
  },
  {
    area: "Business & Strategy",
    fa: "کسب‌وکار و استراتژی",
    icon: "🧭",
    items: ["هم‌راستایی BI با استراتژی", "طراحی KPI و مدیریت عملکرد", "طرح کسب‌وکار و ارزش‌آفرینی از داده", "مدیریت تغییر و فرهنگ داده‌محور"],
  },
  {
    area: "Communication & Visualization",
    fa: "ارتباط و مصورسازی",
    icon: "🎨",
    items: ["طراحی داشبورد مدیریتی", "داستان‌سرایی با داده", "ارائه به مدیران ارشد", "نگارش آکادمیک و مقاله"],
  },
  {
    area: "Research & Theory",
    fa: "پژوهش و نظریه",
    icon: "🔬",
    items: ["فلسفه علم و انتخاب پارادایم", "SEM، پژوهش موردی و علم طراحی", "نظریه‌های IS و نظریه‌پردازی", "مرور نظام‌مند و کتاب‌سنجی"],
  },
  {
    area: "Ethics & Governance",
    fa: "اخلاق و حکمرانی",
    icon: "⚖️",
    items: ["حریم خصوصی و امنیت داده", "انصاف و توضیح‌پذیری الگوریتم", "حکمرانی هوش مصنوعی", "مسئولیت اجتماعی تحلیلگری"],
  },
];

export const goldenBooks = [
  { title: "Analytics, Data Science, & AI: Systems for Decision Support", authors: "Sharda, Delen & Turban", why: "نقشه جامع BI/DSS؛ نقطه شروع و مرجع دائمی" },
  { title: "The Data Warehouse Toolkit", authors: "Kimball & Ross", why: "هر آنچه درباره مدل‌سازی ابعادی باید بدانید" },
  { title: "Data Science for Business", authors: "Provost & Fawcett", why: "تفکر داده‌تحلیلی به زبان مدیران" },
  { title: "Data Mining: Concepts and Techniques", authors: "Han, Kamber & Pei", why: "مرجع کلاسیک الگوریتم‌های داده‌کاوی" },
  { title: "Competing on Analytics", authors: "Davenport & Harris", why: "تحلیلگری به‌مثابه استراتژی رقابتی" },
  { title: "An Introduction to Statistical Learning", authors: "James, Witten, Hastie & Tibshirani", why: "پل آمار به یادگیری ماشین؛ رایگان" },
  { title: "Social Network Analysis: Methods and Applications", authors: "Wasserman & Faust", why: "مرجع بنیادین تحلیل شبکه" },
  { title: "Information Dashboard Design", authors: "Stephen Few", why: "طراحی داشبوردی که واقعاً کار می‌کند" },
  { title: "Process Mining: Data Science in Action", authors: "van der Aalst", why: "پیوند فرآیند و داده" },
  { title: "Multivariate Data Analysis", authors: "Hair et al.", why: "جعبه‌ابزار کمّی رساله" },
  { title: "The Sciences of the Artificial", authors: "Herbert Simon", why: "بنیان فلسفی علم طراحی و تصمیم" },
  { title: "Design Science in IS Research (MISQ 2004)", authors: "Hevner et al.", why: "مشروعیت روش‌شناختی ساختن مصنوع" },
];
