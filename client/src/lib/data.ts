export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  image?: string;
  date: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price?: string;
  image: string;
  link?: string;
}

export interface WebsiteItem {
  name: string;
  description: string;
  link: string;
}

export interface WebsiteCategory {
  category: string;
  sites: WebsiteItem[];
}

export const newsData: NewsItem[] = [
  {
    id: "1",
    title: "پیشرفت‌های هوش مصنوعی در سال جدید",
    summary: "نگاهی به آخرین دستاوردهای هوش مصنوعی و تأثیر آن بر زندگی روزمره",
    content: "هوش مصنوعی در سال‌های اخیر پیشرفت‌های چشمگیری داشته است. از مدل‌های زبانی بزرگ تا سیستم‌های تشخیص تصویر، فناوری هوش مصنوعی در حال تغییر نحوه زندگی و کار ما است.\n\nشرکت‌های بزرگ فناوری سرمایه‌گذاری‌های عظیمی در این حوزه انجام داده‌اند و انتظار می‌رود که در سال‌های آینده شاهد تحولات بیشتری باشیم.\u200c این پیشرفت‌ها شامل بهبود در پردازش زبان طبیعی، بینایی ماشین و رباتیک می‌شود.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۲۰",
  },
  {
    id: "2",
    title: "توسعه فناوری‌های سبز در ایران",
    summary: "ایران گام‌های بزرگی در زمینه انرژی‌های تجدیدپذیر برداشته است",
    content: "صنعت انرژی‌های تجدیدپذیر در ایران رشد قابل توجهی را تجربه کرده است. نیروگاه‌های خورشیدی و بادی جدیدی در سراسر کشور راه‌اندازی شده‌اند و ظرفیت تولید انرژی پاک به طور چشمگیری افزایش یافته است.",
    date: "۱۴۰۴/۰۱/۱۸",
  },
  {
    id: "3",
    title: "نوآوری در صنعت بانکداری دیجیتال",
    summary: "بانک‌های ایرانی خدمات دیجیتال جدیدی ارائه می‌دهند",
    content: "بانکداری دیجیتال در ایران با سرعت زیادی در حال پیشرفت است. اپلیکیشن‌های بانکی جدید امکانات متنوعی از پرداخت آنلاین تا سرمایه‌گذاری را فراهم کرده‌اند.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۱۵",
  },
  {
    id: "4",
    title: "رشد استارتاپ‌های فناوری در تهران",
    summary: "اکوسیستم استارتاپی ایران در حال گسترش است و فرصت‌های شغلی جدیدی ایجاد کرده",
    content: "تهران به یکی از مراکز مهم استارتاپی خاورمیانه تبدیل شده است. با حمایت سرمایه‌گذاران و شتاب‌دهنده‌ها، صدها استارتاپ جدید در حوزه‌های مختلف فناوری شکل گرفته‌اند.\n\nاین رشد منجر به ایجاد هزاران فرصت شغلی برای جوانان ایرانی شده و امید به آینده‌ای روشن‌تر در حوزه فناوری ایران را زنده نگه داشته است.",
    date: "۱۴۰۴/۰۱/۱۲",
  },
  {
    id: "5",
    title: "آموزش آنلاین و تحول دیجیتال در مدارس",
    summary: "سیستم آموزشی ایران با بهره‌گیری از فناوری‌های نوین در حال تحول است",
    content: "پلتفرم‌های آموزش آنلاین در ایران رشد بسیار زیادی داشته‌اند. مدارس و دانشگاه‌ها از ابزارهای دیجیتال برای بهبود کیفیت آموزش استفاده می‌کنند.",
    date: "۱۴۰۴/۰۱/۱۰",
  },
  {
    id: "6",
    title: "پیشرفت در حوزه امنیت سایبری",
    summary: "تقویت زیرساخت‌های امنیتی فضای مجازی کشور",
    content: "با افزایش تهدیدات سایبری، ایران اقدامات گسترده‌ای برای تقویت امنیت فضای مجازی خود انجام داده است. مراکز تخصصی امنیت سایبری جدیدی تأسیس شده و آموزش‌های تخصصی در این حوزه گسترش یافته است.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۰۸",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "1",
    title: "طراحی وبسایت حرفه‌ای",
    description: "طراحی و توسعه وبسایت‌های مدرن و واکنش‌گرا با جدیدترین فناوری‌ها",
    price: "از ۵,۰۰۰,۰۰۰ تومان",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "2",
    title: "توسعه اپلیکیشن موبایل",
    description: "ساخت اپلیکیشن‌های iOS و Android با کیفیت بالا",
    price: "از ۱۰,۰۰۰,۰۰۰ تومان",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "3",
    title: "مشاوره سئو و بازاریابی دیجیتال",
    description: "بهینه‌سازی موتور جستجو و استراتژی‌های بازاریابی آنلاین",
    price: "از ۲,۰۰۰,۰۰۰ تومان",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "4",
    title: "مدیریت شبکه‌های اجتماعی",
    description: "مدیریت حرفه‌ای صفحات اینستاگرام، تلگرام و سایر شبکه‌ها",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
    link: "#",
  },
];

export const websitesData: WebsiteCategory[] = [
  {
    category: "موتورهای جستجو",
    sites: [
      { name: "گوگل", description: "بزرگترین موتور جستجوی جهان", link: "https://google.com" },
      { name: "بینگ", description: "موتور جستجوی مایکروسافت", link: "https://bing.com" },
    ],
  },
  {
    category: "آموزشی",
    sites: [
      { name: "ویرگول", description: "پلتفرم انتشار مقالات فارسی", link: "https://virgool.io" },
      { name: "مکتب‌خونه", description: "پلتفرم آموزش آنلاین", link: "https://maktabkhooneh.org" },
      { name: "فرادرس", description: "آموزش‌های ویدیویی دانشگاهی", link: "https://faradars.org" },
    ],
  },
  {
    category: "خبری",
    sites: [
      { name: "خبرآنلاین", description: "پایگاه خبری تحلیلی", link: "https://khabaronline.ir" },
      { name: "زومیت", description: "رسانه فناوری و نوآوری", link: "https://zoomit.ir" },
    ],
  },
  {
    category: "ابزار و خدمات",
    sites: [
      { name: "دیوار", description: "پلتفرم آگهی و خرید و فروش", link: "https://divar.ir" },
      { name: "اسنپ", description: "سرویس تاکسی آنلاین", link: "https://snapp.ir" },
      { name: "دیجی‌کالا", description: "فروشگاه آنلاین", link: "https://digikala.com" },
    ],
  },
];

export interface SearchResult {
  title: string;
  url: string;
  description: string;
}

export const sampleSearchResults: SearchResult[] = [
  {
    title: "هوش مصنوعی چیست؟ - ویکی‌پدیا",
    url: "https://fa.wikipedia.org/wiki/هوش_مصنوعی",
    description: "هوش مصنوعی شاخه‌ای از علوم رایانه است که به ساخت ماشین‌های هوشمند می‌پردازد.",
  },
  {
    title: "آموزش هوش مصنوعی - فرادرس",
    url: "https://faradars.org/ai",
    description: "دوره‌های آموزشی جامع هوش مصنوعی و یادگیری ماشین به زبان فارسی.",
  },
  {
    title: "کاربردهای هوش مصنوعی در زندگی روزمره",
    url: "https://zoomit.ir/ai-applications",
    description: "بررسی کاربردهای مختلف هوش مصنوعی از دستیارهای صوتی تا خودروهای خودران.",
  },
];

export const sampleImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300&h=200&fit=crop",
  "https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=300&h=200&fit=crop",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300&h=200&fit=crop",
  "https://images.unsplash.com/photo-1531746790095-e5137f3267ac?w=300&h=200&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=300&h=200&fit=crop",
];

export const sampleVideos = [
  { title: "مقدمه‌ای بر هوش مصنوعی", thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop" },
  { title: "آموزش پایتون برای مبتدیان", thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=225&fit=crop" },
  { title: "یادگیری ماشین در عمل", thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=225&fit=crop" },
];
