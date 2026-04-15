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
    content:
      "هوش مصنوعی در سال‌های اخیر پیشرفت‌های چشمگیری داشته است. از مدل‌های زبانی بزرگ تا سیستم‌های تشخیص تصویر، فناوری هوش مصنوعی در حال تغییر نحوه زندگی و کار ما است.\n\nشرکت‌های بزرگ فناوری سرمایه‌گذاری‌های عظیمی در این حوزه انجام داده‌اند و انتظار می‌رود که در سال‌های آینده شاهد تحولات بیشتری باشیم.\u200c این پیشرفت‌ها شامل بهبود در پردازش زبان طبیعی، بینایی ماشین و رباتیک می‌شود.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۲۰",
  },
  {
    id: "2",
    title: "توسعه فناوری‌های سبز در ایران",
    summary: "ایران گام‌های بزرگی در زمینه انرژی‌های تجدیدپذیر برداشته است",
    content:
      "صنعت انرژی‌های تجدیدپذیر در ایران رشد قابل توجهی را تجربه کرده است. نیروگاه‌های خورشیدی و بادی جدیدی در سراسر کشور راه‌اندازی شده‌اند و ظرفیت تولید انرژی پاک به طور چشمگیری افزایش یافته است.",
    date: "۱۴۰۴/۰۱/۱۸",
  },
  {
    id: "3",
    title: "نوآوری در صنعت بانکداری دیجیتال",
    summary: "بانک‌های ایرانی خدمات دیجیتال جدیدی ارائه می‌دهند",
    content:
      "بانکداری دیجیتال در ایران با سرعت زیادی در حال پیشرفت است. اپلیکیشن‌های بانکی جدید امکانات متنوعی از پرداخت آنلاین تا سرمایه‌گذاری را فراهم کرده‌اند.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۱۵",
  },
  {
    id: "4",
    title: "رشد استارتاپ‌های فناوری در تهران",
    summary:
      "اکوسیستم استارتاپی ایران در حال گسترش است و فرصت‌های شغلی جدیدی ایجاد کرده",
    content:
      "تهران به یکی از مراکز مهم استارتاپی خاورمیانه تبدیل شده است. با حمایت سرمایه‌گذاران و شتاب‌دهنده‌ها، صدها استارتاپ جدید در حوزه‌های مختلف فناوری شکل گرفته‌اند.\n\nاین رشد منجر به ایجاد هزاران فرصت شغلی برای جوانان ایرانی شده و امید به آینده‌ای روشن‌تر در حوزه فناوری ایران را زنده نگه داشته است.",
    date: "۱۴۰۴/۰۱/۱۲",
  },
  {
    id: "5",
    title: "آموزش آنلاین و تحول دیجیتال در مدارس",
    summary:
      "سیستم آموزشی ایران با بهره‌گیری از فناوری‌های نوین در حال تحول است",
    content:
      "پلتفرم‌های آموزش آنلاین در ایران رشد بسیار زیادی داشته‌اند. مدارس و دانشگاه‌ها از ابزارهای دیجیتال برای بهبود کیفیت آموزش استفاده می‌کنند.",
    date: "۱۴۰۴/۰۱/۱۰",
  },
  {
    id: "6",
    title: "پیشرفت در حوزه امنیت سایبری",
    summary: "تقویت زیرساخت‌های امنیتی فضای مجازی کشور",
    content:
      "با افزایش تهدیدات سایبری، ایران اقدامات گسترده‌ای برای تقویت امنیت فضای مجازی خود انجام داده است. مراکز تخصصی امنیت سایبری جدیدی تأسیس شده و آموزش‌های تخصصی در این حوزه گسترش یافته است.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    date: "۱۴۰۴/۰۱/۰۸",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "1",
    title: "طراحی وبسایت حرفه‌ای",
    description:
      "طراحی و توسعه وبسایت‌های مدرن و واکنش‌گرا با جدیدترین فناوری‌ها",
    price: "از ۵,۰۰۰,۰۰۰ تومان",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "2",
    title: "توسعه اپلیکیشن موبایل",
    description: "ساخت اپلیکیشن‌های iOS و Android با کیفیت بالا",
    price: "از ۱۰,۰۰۰,۰۰۰ تومان",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "3",
    title: "مشاوره سئو و بازاریابی دیجیتال",
    description: "بهینه‌سازی موتور جستجو و استراتژی‌های بازاریابی آنلاین",
    price: "از ۲,۰۰۰,۰۰۰ تومان",
    image:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop",
    link: "#",
  },
  {
    id: "4",
    title: "مدیریت شبکه‌های اجتماعی",
    description: "مدیریت حرفه‌ای صفحات اینستاگرام، تلگرام و سایر شبکه‌ها",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
    link: "#",
  },
];

export const websitesData: WebsiteCategory[] = [
  {
    category: "موتورهای جستجو",
    sites: [
      {
        name: "گوگل",
        description: "بزرگترین موتور جستجوی جهان",
        link: "https://google.com",
      },
      {
        name: "بینگ",
        description: "موتور جستجوی مایکروسافت",
        link: "https://bing.com",
      },
    ],
  },
  {
    category: "آموزشی",
    sites: [
      {
        name: "ویرگول",
        description: "پلتفرم انتشار مقالات فارسی",
        link: "https://virgool.io",
      },
      {
        name: "مکتب‌خونه",
        description: "پلتفرم آموزش آنلاین",
        link: "https://maktabkhooneh.org",
      },
      {
        name: "فرادرس",
        description: "آموزش‌های ویدیویی دانشگاهی",
        link: "https://faradars.org",
      },
    ],
  },
  {
    category: "خبری",
    sites: [
      {
        name: "خبرآنلاین",
        description: "پایگاه خبری تحلیلی",
        link: "https://khabaronline.ir",
      },
      {
        name: "زومیت",
        description: "رسانه فناوری و نوآوری",
        link: "https://zoomit.ir",
      },
    ],
  },
  {
    category: "ابزار و خدمات",
    sites: [
      {
        name: "دیوار",
        description: "پلتفرم آگهی و خرید و فروش",
        link: "https://divar.ir",
      },
      {
        name: "اسنپ",
        description: "سرویس تاکسی آنلاین",
        link: "https://snapp.ir",
      },
      {
        name: "دیجی‌کالا",
        description: "فروشگاه آنلاین",
        link: "https://digikala.com",
      },
    ],
  },
];

export const sampleImages = [
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549385_852.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549386_174.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549389_349.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549390_980.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549387_328.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549391_186.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549388_367.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549393_912.jpg",
  "https://cdn.yjc.ir/files/fa/news/1397/6/5/8549392_748.jpg",
];

export const sampleVideos = [
  {
    title: "مقدمه‌ای بر هوش مصنوعی",
    thumbnail:
      "https://nimboom-zrbn.zarebin.ir/aWOMIFptTNvZMcU6tdxnzg/4764998504/avt/64627817-9683-l__1508.jpg?width=300&quality=90&secret=pt0mL5D0f_vHeQanvmhmqg&zb_svc=smc&zb_st=media_crawler&zb_pl=0&zb_origin=media&zb_type=external&zb_src=static.cdn.asset.aparat.com&zb_dmn=static.cdn.asset.aparat.com&zb_scm=https&zb_price=half&zb_fundamental_id=&zb_gender_id=&zb_province_name=",
  },
  {
    title: "آموزش پایتون برای مبتدیان",
    thumbnail:
      "https://nimboom-zrbn.zarebin.ir/TSMqHnEMUQ_5BPh8XDuMQg/4764998504/avt/68504067-8767-l__2353.jpg?width=300&quality=90&secret=kRnQo7EANegkB8DtFO4lJA&zb_svc=smc&zb_st=media_crawler&zb_pl=0&zb_origin=media&zb_type=external&zb_src=static.cdn.asset.aparat.com&zb_dmn=static.cdn.asset.aparat.com&zb_scm=https&zb_price=half&zb_fundamental_id=&zb_gender_id=&zb_province_name=",
  },
  {
    title: "یادگیری ماشین در عمل",
    thumbnail:
      "https://nimboom-zrbn.zarebin.ir/0TPvt5BEf--zTuzdouxalg/4764998504/avt/60649829-2442-l__6637.jpg?width=300&quality=90&secret=tDBblF6SeIo5HP8KwbMzBA&zb_svc=smc&zb_st=media_crawler&zb_pl=0&zb_origin=media&zb_type=external&zb_src=static.cdn.asset.aparat.com&zb_dmn=static.cdn.asset.aparat.com&zb_scm=https&zb_price=half&zb_fundamental_id=&zb_gender_id=&zb_province_name=",
  },
];
