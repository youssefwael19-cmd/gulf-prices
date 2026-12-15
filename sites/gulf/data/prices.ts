// Real shop prices, checked by hand on 13 December 2026.
// Every entry has: price, shop, source URL and the date it was checked.
// No price here is estimated or converted from another currency.
// A model with no verified price is not listed on a page.

export type Country = "uae" | "ksa";

export type PricePoint = {
  price: number;
  currency: "AED" | "SAR";
  shop: string;
  url: string;
  checkedAt: string;
  note?: string;
};

export type Phone = {
  slug: string;
  name: string;
  brand: string;
  storage: string;
  intro: string;
  uae?: PricePoint;
  ksa?: PricePoint;
  specs: string[];
};

const CHECKED = "2026-12-13";

export const phones: Phone[] = [
  {
    slug: "iphone-16",
    name: "آيفون 16",
    brand: "Apple",
    storage: "128 جيجابايت",
    intro:
      "آيفون 16 بشاشة 6.1 بوصة ومعالج A18. السعر في الإمارات أقل من السعودية بفارق واضح في آخر رصد، لأن نون الإمارات يبيع النسخة الدولية.",
    uae: {
      price: 2599,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/iphone-16-128gb-black-5g-with-facetime-international-version/N70106131V/p",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 3799,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/apple-iphone-16-smartphones-642512.html",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.1 بوصة", "معالج A18", "كاميرا 48 ميجابكسل", "منفذ USB-C"],
  },
  {
    slug: "iphone-16-pro-max",
    name: "آيفون 16 برو ماكس",
    brand: "Apple",
    storage: "256 جيجابايت",
    intro:
      "آيفون 16 برو ماكس بشاشة 6.9 بوصة وثلاث كاميرات. أرخص سعر رصدناه في الإمارات من نون، وفي السعودية من إكسترا بفارق يقارب ألف ريال عن سعر جرير المعتاد.",
    uae: {
      price: 3799,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/iphone-16-pro-max-256gb-desert-titanium-5g-with-facetime-middle-east-version/N70105592V/p",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 4778,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/mobiles-tablets/mobiles/smartphone/apple-iphone-16-pro-max-5g-6-9-inch-256gb-desert-titanium/p/100376379",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.9 بوصة", "معالج A18 Pro", "كاميرا 48 ميجابكسل", "تيتانيوم"],
  },
  {
    slug: "galaxy-s25",
    name: "سامسونج جالاكسي S25",
    brand: "Samsung",
    storage: "256 جيجابايت",
    intro:
      "جالاكسي S25 بشاشة 6.2 بوصة ومعالج Snapdragon 8 Elite. رصدنا سعره في شرف دي جي أقل من جرير السعودية بعد التحويل، لكن الفرق صغير.",
    uae: {
      price: 2200,
      currency: "AED",
      shop: "شرف دي جي",
      url: "https://uae.sharafdg.com/product/samsung-galaxy-s25-5g-256gb-12gb-ram-blueblack-ai-smartphone-middle-east-version?promo=4082917",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 2299,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/samsung-galaxy-s25-smartphones-650999.html",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.2 بوصة", "Snapdragon 8 Elite", "12 جيجابايت رام", "كاميرا 50 ميجابكسل"],
  },
  {
    slug: "galaxy-a56",
    name: "سامسونج جالاكسي A56",
    brand: "Samsung",
    storage: "128 جيجابايت",
    intro:
      "جالاكسي A56 من الفئة المتوسطة العليا. سعره في الإمارات 1,249 درهمًا في شرف دي جي، وفي السعودية 1,325 ريالًا في جرير.",
    uae: {
      price: 1249,
      currency: "AED",
      shop: "شرف دي جي",
      url: "https://uae.sharafdg.com/product/samsung-galaxy-a56-5g-128gb-8gb-ram-awesome-graphite-smartphone/",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 1325,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/samsung-galaxy-a56-5g-smartphones-654436.html",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.7 بوصة", "8 جيجابايت رام", "بطارية 5,000 مللي أمبير", "كاميرا 50 ميجابكسل"],
  },
  {
    slug: "redmi-note-14-pro",
    name: "شاومي ريدمي نوت 14 برو",
    brand: "Xiaomi",
    storage: "256 جيجابايت",
    intro:
      "ريدمي نوت 14 برو من أكثر الهواتف مبيعًا في الخليج. رصدنا نسخة 4G في كارفور الإمارات بسعر 1,028.92 درهمًا، ونسخة 5G في جرير السعودية بسعر 999 ريالًا.",
    uae: {
      price: 1028.92,
      currency: "AED",
      shop: "كارفور الإمارات",
      url: "https://www.carrefouruae.com/mafuae/en/smartphones/xiamoi-redmi-note-14-pro-8gb-ram-256gb-4g-midnight-black-global-version/p/6941812742136",
      checkedAt: CHECKED,
      note: "نسخة 4G، رام 8 جيجابايت",
    },
    ksa: {
      price: 999,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/xiaomi-redmi-note-14-pro-5g-smartphones-649993.html",
      checkedAt: CHECKED,
      note: "نسخة 5G، رام 12 جيجابايت",
    },
    specs: ["شاشة AMOLED", "كاميرا 200 ميجابكسل", "بطارية 5,500 مللي أمبير", "شحن سريع"],
  },
  {
    slug: "honor-x9c",
    name: "هونر X9c",
    brand: "Honor",
    storage: "256 جيجابايت",
    intro:
      "هونر X9c ببطارية 6,600 مللي أمبير وشاشة AMOLED. سعره متقارب في البلدين: 1,475 درهمًا في نون الإمارات و1,499 ريالًا في جرير.",
    uae: {
      price: 1475,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/x9c-5g-dual-sim-12gb-ram-256gb-rom-jade-cyan-international-version/N70133896V/p/",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 1499,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/honor-x9c-5g-smartphones-645949.html",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.78 بوصة AMOLED", "بطارية 6,600 مللي أمبير", "12 جيجابايت رام", "مقاومة السقوط"],
  },
  {
    slug: "realme-14-pro",
    name: "ريلمي 14 برو",
    brand: "realme",
    storage: "256 جيجابايت",
    intro:
      "ريلمي 14 برو بكاميرا 50 ميجابكسل وشاشة منحنية. رصدناه في جرير بسعر 915 درهمًا في الإمارات و999 ريالًا في السعودية.",
    uae: {
      price: 915,
      currency: "AED",
      shop: "جرير الإمارات",
      url: "https://www.jarir.com/ae-en/realme-14-pro-5g-smartphones-654928.html",
      checkedAt: CHECKED,
    },
    ksa: {
      price: 999,
      currency: "SAR",
      shop: "جرير",
      url: "https://www.jarir.com/sa-en/realme-14-pro-5g-smartphones-654928.html",
      checkedAt: CHECKED,
    },
    specs: ["شاشة 6.77 بوصة", "كاميرا 50 ميجابكسل", "بطارية 5,000 مللي أمبير", "شحن 45 واط"],
  },
];

export type ApplianceCategory = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  /** What price we track, so the number is not compared across sizes. */
  tracked: string;
  tips: string[];
  uae?: PricePoint;
  ksa?: PricePoint;
};

export const applianceCategories: ApplianceCategory[] = [
  {
    slug: "fridge",
    name: "الثلاجة",
    short: "ثلاجة",
    intro:
      "نرصد سعر ثلاجة قياسية بحجم قريب من 500 لتر. هذا الحجم هو الأكثر بيعًا في الشقق والفلل الصغيرة في الخليج.",
    tracked: "ثلاجة بابين، 500 لتر تقريبًا",
    tips: [
      "قارن سعة اللترات الصافية، لا الإجمالية.",
      "الموتور الإنفرتر يستهلك كهرباء أقل.",
      "سعر التوصيل يختلف من متجر لآخر.",
    ],
    uae: {
      price: 1799,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/N53386422A/p",
      checkedAt: CHECKED,
      note: "Nobel NR550NF، 550 لتر إجمالي",
    },
    ksa: {
      price: 1954,
      currency: "SAR",
      shop: "أمازون السعودية",
      url: "https://www.amazon.sa/-/en/Midea-Refrigerator-Cu-Ft-Inverter-Compressor/dp/B0DJ8WD65V",
      checkedAt: CHECKED,
      note: "Midea، 18 قدم مكعب، بابين",
    },
  },
  {
    slug: "washer",
    name: "الغسالة",
    short: "غسالة",
    intro:
      "نرصد سعر غسالة أوتوماتيك بفتحة أمامية وحجم 8 كيلوجرام، وهو الحجم المناسب لأسرة من ثلاثة إلى خمسة أفراد.",
    tracked: "غسالة أوتوماتيك، 8 كجم، فتحة أمامية",
    tips: [
      "سرعة العصر 1200 دورة كافية لمعظم الملابس.",
      "تأكد من عرض 60 سم قبل الشراء.",
      "خدمة التركيب قد تكون مدفوعة.",
    ],
    uae: {
      price: 929,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/8-kg-front-loading-washing-machine-1200rpm-steam-wash-durable-inverter-quick-wash-self-diagnostic-fault-finding-drum-clean-delay-end-8-kg-wf1i8012bt-grey/N70063161V/p",
      checkedAt: CHECKED,
      note: "Hisense WF1I8012BT، 8 كجم",
    },
    ksa: {
      price: 1949,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/large-appliances-/washing-machines/front-load/samsung-front-load-washing-machine-8kg-wifi-inverter-eco-bubble-tech-1400rpm-white/p/100386908",
      checkedAt: CHECKED,
      note: "Samsung WW80CGC04DAE، 8 كجم",
    },
  },
  {
    slug: "ac",
    name: "المكيف",
    short: "مكيف",
    intro:
      "نرصد سعر مكيف سبليت 1.5 طن، 18,000 وحدة حرارية. هذا الحجم يكفي غرفة مساحتها 20 إلى 25 مترًا مربعًا في جو الخليج.",
    tracked: "مكيف سبليت، 1.5 طن / 18,000 BTU",
    tips: [
      "اطلب مكيفًا بضاغط إنفرتر لتوفير الكهرباء.",
      "السعر غالبًا لا يشمل التركيب.",
      "تحقق من الضمان المحلي، لا الدولي فقط.",
    ],
    uae: {
      price: 1498,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/1-5-ton-split-air-conditioner-18000-btu-rotary-compressor-i-feel-function-gold-fins-4-way-swing-indoor-hxwxd-31x95-2x22-7-cms-1760-w-wsn-1823ltya-white/N70073490V/p",
      checkedAt: CHECKED,
      note: "Westpoint WSN-1823LTYA، 18,000 BTU",
    },
    ksa: {
      price: 2399,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/large-appliances-/air-conditioner/split-air-conditioner/samsung-split-ac-17-000-btu-wifi-white/p/100361790",
      checkedAt: CHECKED,
      note: "Samsung AR18DVFZAWK/MG، 1.5 طن",
    },
  },
  {
    slug: "tv",
    name: "التلفزيون",
    short: "تلفزيون",
    intro:
      "نرصد سعر تلفزيون 55 بوصة بدقة 4K. هذا المقاس هو الأكثر طلبًا لغرف المعيشة في الخليج.",
    tracked: "تلفزيون 55 بوصة، 4K ذكي",
    tips: [
      "تأكد من وجود تطبيقات Netflix وYouTube.",
      "عدد منافذ HDMI يهم إذا وصلت رسيفر وجهاز ألعاب.",
      "الضمان المحلي أهم من السعر الأقل.",
    ],
    uae: {
      price: 1099,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/hisense-55e6s-55-inch-4k-uhd-smart-tv-with-ai-4k-upscaler-dolby-vision-ai-smooth-motion-bluetooth-hdmi-wi-fi-usb-dts-virtual-x-eye-care-mode-55e6s-55e6s-black/N70405598V/p",
      checkedAt: CHECKED,
      note: "Hisense 55E6S",
    },
    ksa: {
      price: 1695,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/electronics/television/led/samsung-55-4k-crystal-uhd/p/100513896",
      checkedAt: CHECKED,
      note: "Samsung UA55U8000HUXSA",
    },
  },
  {
    slug: "microwave",
    name: "الميكروويف",
    short: "ميكروويف",
    intro:
      "نرصد سعر ميكروويف 20 لترًا بقوة 700 واط. الحجم الصغير مناسب للمطبخ العربي الصغير.",
    tracked: "ميكروويف 20 لترًا، 700 واط",
    tips: [
      "القدرة بالواط تحدد سرعة التسخين.",
      "الشبكة الدوارة تسهل التنظيف.",
      "بعض الموديلات تحتاج محول جهد، تحقق أولًا.",
    ],
    uae: {
      price: 199,
      currency: "AED",
      shop: "أمازون الإمارات",
      url: "https://www.amazon.ae/Midea-Microwave-XmartWave-Technology-MM7P012MZ-WH/dp/B0F3NQ16PB",
      checkedAt: CHECKED,
      note: "Midea MM7P012MZ-WH",
    },
    ksa: {
      price: 269,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/small-appliances/food-and-beverage-appliances/microwave/classpro-microwave-oven-20l-700w-white/p/100212252",
      checkedAt: CHECKED,
      note: "ClassPro CPMW720AT",
    },
  },
  {
    slug: "oven",
    name: "الفرن",
    short: "فرن",
    intro:
      "نرصد سعر فرن كهربائي مبني بعرض 60 سم. الفرن المبني يوفّر مساحة ويظهر بشكل أنيق في المطبخ الحديث.",
    tracked: "فرن مبني كهربائي، 60 سم",
    tips: [
      "قِس فتحة المطبخ قبل الطلب.",
      "مروحة الحمل الحراري توزع الحرارة أفضل.",
      "التنظيف الذاتي يوفّر وقتًا كبيرًا.",
    ],
    uae: {
      price: 1799,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/60-cm-built-in-electric-oven-70-l-fan-assisted-convection-aquactiva-self-clean-fct625nxl-black/N70357864V/p",
      checkedAt: CHECKED,
      note: "Candy FCT625NXL، 60 سم",
    },
    ksa: {
      price: 2099,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/large-appliances-/built-in/ovens/lg-built-in-electric-oven-60cm-72l-true-convection-stainless-steel-black-finish/p/100503930",
      checkedAt: CHECKED,
      note: "LG WSEZM7225S2، 72 لترًا",
    },
  },
  {
    slug: "water-heater",
    name: "سخان الماء",
    short: "سخان ماء",
    intro:
      "نرصد سعر سخان ماء كهربائي 50 لترًا. الحجم يكفي حمامًا واحدًا أو مطبخًا مع حمام صغير.",
    tracked: "سخان كهربائي، 50 لترًا",
    tips: [
      "العزل الجيد يحفظ الماء ساخنًا أطول.",
      "تأكد من توفر قطع الغيار في بلدك.",
      "التركيب يحتاج كهربائيًا معتمدًا.",
    ],
    uae: {
      price: 295,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/glasslined-storage-electric-water-heater-horizontal-50l-mac-al-gurg/ZA730AA23BF05EF911746Z/p/",
      checkedAt: CHECKED,
      note: "MAC AL GURG، 50 لترًا أفقي",
    },
    ksa: {
      price: 763.79,
      currency: "SAR",
      shop: "أمازون السعودية",
      url: "https://www.amazon.sa/-/en/Ariston-Wall-Hung-Electric-Water-Heater/dp/B08CHMNW9X",
      checkedAt: CHECKED,
      note: "Ariston PRO1 R",
    },
  },
  {
    slug: "vacuum",
    name: "المكنسة الكهربائية",
    short: "مكنسة",
    intro:
      "نرصد سعر مكنسة كهربائية بسلك وقوة شفط عالية. المكنسة العادية ما زالت أرخص وأقوى من اللاسلكية.",
    tracked: "مكنسة بسلك، 1800–1900 واط",
    tips: [
      "فلتر HEPA مهم لمن عنده حساسية.",
      "سعة الكيس أو الوعاء تؤثر على عدد المرات التي تفرغها.",
      "الوزن يهم إذا صعدت السلالم.",
    ],
    uae: {
      price: 223.39,
      currency: "AED",
      shop: "نون",
      url: "https://www.noon.com/uae-en/2-2l-1900-watts-vacuum-cleaner-cyclonic-power-double-hepa-filtration-compact-size-soft-start-2-in-1-nozzle-hvc1901gacrcy-red-black-1900-w-hvc1901gacrcy-red-black/N70209160V/p",
      checkedAt: CHECKED,
      note: "Hisense HVC1901GACRCY، 1900 واط",
    },
    ksa: {
      price: 329,
      currency: "SAR",
      shop: "إكسترا",
      url: "https://www.extra.com/en-sa/small-appliances/home-environment-care/vacuum-cleaner/midea-vacuum-cleaner-bagless-corded-2-l-1800-w-blue/p/MP00009383",
      checkedAt: CHECKED,
      note: "Midea، 1800 واط، 2 لتر",
    },
  },
];

export type ApplianceSlug = `${string}-uae` | `${string}-saudi`;

export function getAppliancePage(slug: string) {
  const country: Country = slug.endsWith("-saudi") ? "ksa" : "uae";
  const categorySlug = slug.replace(/-uae$/, "").replace(/-saudi$/, "");
  const category = applianceCategories.find((c) => c.slug === categorySlug);
  if (!category) return null;
  return { category, country, price: country === "uae" ? category.uae : category.ksa };
}

export function getPhone(slug: string) {
  return phones.find((p) => p.slug === slug) ?? null;
}

const fmt = new Intl.NumberFormat("en-AE", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatPrice(p: PricePoint): string {
  return `${fmt.format(p.price)} ${p.currency === "AED" ? "د.إ" : "ر.س"}`;
}

export function formatCheckedDate(iso: string): string {
  return new Intl.DateTimeFormat("ar-AE-u-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dubai",
  }).format(new Date(iso));
}
