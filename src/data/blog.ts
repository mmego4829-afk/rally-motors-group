import { LocalizedText } from "@/types";

export type BlogCategory = "ev_tech" | "charging" | "maintenance";

export interface BlogPost {
  slug: string;
  category: BlogCategory;
  categoryLabel: LocalizedText;
  image: string;
  date: string;
  readTime: LocalizedText;
  author: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  takeaways: LocalizedText[];
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ev-battery-care-egypt-summer",
    category: "ev_tech",
    categoryLabel: { en: "EV Tech & Battery", ar: "تقنيات وبطاريات EV" },
    image: "/images/services/ev-maintenance.jpg",
    date: "2026-12-02",
    readTime: { en: "5 min read", ar: "5 دقائق قراءة" },
    author: {
      en: "Eng. Mostafa Adel · HV EV Lead",
      ar: "م. مصطفى عادل · رئيس قسم الجهد العالي",
    },
    title: {
      en: "How to Protect Your EV Battery During Egypt's Hot Summers",
      ar: "كيف تحافظ على بطارية سيارتك الكهربائية في صيف مصر الحار",
    },
    excerpt: {
      en: "High ambient temperatures above 40°C put extra stress on lithium-ion & Blade packs. Learn the 5 engineering practices that keep your Battery SoH above 95%.",
      ar: "ارتفاع درجات الحرارة فوق 40 درجة يضع ضغطاً إضافياً على بطاريات الليثيوم وBlade. تعرّف على 5 خطوات هندسية تحافظ على كفاءة البطارية فوق 95%.",
    },
    takeaways: [
      {
        en: "Keep daily AC charging between 20% and 80% unless preparing for highway travel.",
        ar: "حافظ على الشحن اليومي بين 20% و80% إلا قبل السفر لمسافات طويلة.",
      },
      {
        en: "Check dielectric battery coolant and heat-pump performance before every summer.",
        ar: "افحص سائل تبريد البطارية والمضخة الحرارية قبل كل موسم صيف.",
      },
      {
        en: "Avoid DC fast-charging immediately after high-speed highway driving in peak midday heat.",
        ar: "تجنب الشحن السريع DC مباشرة بعد القيادة السريعة في ذروة حرارة الظهيرة.",
      },
    ],
    sections: [
      {
        heading: {
          en: "Why Thermal Management Matters Most in Egypt",
          ar: "لماذا تعد منظومة التبريد الحراري الأهم في مصر؟",
        },
        body: {
          en: "Modern electric vehicles like Mercedes EQE, BYD Sealion 7, and BMW iX3 rely on liquid-cooled battery thermal loops. When coolant degrades or radiator fins clog with desert dust, the Battery Management System (BMS) must work harder and may throttle fast-charging speeds.",
          ar: "تعتمد السيارات الكهربائية الحديثة مثل مرسيدس EQE وBYD Sealion 7 وBMW iX3 على دوائر تبريد سائلة للبطارية. عند تراجع كفاءة سائل التبريد أو تراكم الأتربة على الردياتير، يضطر نظام إدارة البطارية (BMS) للعمل بجهد مضاعف وقد يخفض سرعة الشحن السريع.",
        },
      },
      {
        heading: {
          en: "Annual Cell Balancing & SoH Diagnostics",
          ar: "موازنة الخلايا السنوية وفحص SoH",
        },
        body: {
          en: "At Rally Motors Group's EV Centers in 6th of October and New Cairo, our engineers run cell-level voltage balance checks and insulation resistance scans. Detecting a weak thermal valve or imbalanced module early prevents costly pack degradation and protects resale value.",
          ar: "في مراكز السيارات الكهربائية برالي موتورز جروب بـ 6 أكتوبر والقاهرة الجديدة، يجري مهندسونا فحصاً دقيقاً لتوازن فولتية الخلايا واختبار العزل. اكتشاف أي خلل في صمام التبريد مبكراً يمنع تدهور البطارية ويحفظ قيمة السيارة.",
        },
      },
    ],
  },
  {
    slug: "ccs2-vs-gbt-charging-guide-egypt",
    category: "charging",
    categoryLabel: { en: "Charging & Adapters", ar: "الشحن والمحولات" },
    image: "/images/products/ccs2-gbt-adapter.jpg",
    date: "2026-11-24",
    readTime: { en: "6 min read", ar: "6 دقائق قراءة" },
    author: {
      en: "Rally EV Ecosystem Team",
      ar: "فريق منظومة الشحن — رالي موتورز",
    },
    title: {
      en: "CCS2 vs GB/T in Egypt: The Complete Fast-Charging & Adapter Guide",
      ar: "الدليل الشامل للشحن السريع في مصر: الفرق بين CCS2 و GB/T والمحولات",
    },
    excerpt: {
      en: "Driving a Chinese-spec GB/T EV or European Type 2 / CCS2 vehicle in Egypt? Here is everything you need to know about home chargers and 400A DC adapters.",
      ar: "هل تقود سيارة صينية بمنفذ GB/T أو أوروبية بمنفذ CCS2 في مصر؟ إليك الدليل الكامل لاختيار الشاحن المنزلي ومحول الشحن السريع 400A.",
    },
    takeaways: [
      {
        en: "Most Egyptian public DC fast-charging stations use European CCS2 connectors.",
        ar: "معظم محطات الشحن السريع العامة في مصر تعتمد على منفذ CCS2 الأوروبي.",
      },
      {
        en: "GB/T vehicles (BYD, Xiaomi EV, Chinese VW ID) need a certified 400A CCS2-to-GBT DC adapter for highway fast charging.",
        ar: "سيارات GB/T (مثل BYD وشاومي) تحتاج محول CCS2 إلى GB/T معتمد بقدرة 400 أمبير للشحن السريع على الطرق.",
      },
      {
        en: "For home charging, Zencar 7kW (single-phase) or 11kW/22kW (3-phase) portable chargers cover 99% of daily needs.",
        ar: "للشحن المنزلي، شواحن Zencar بقدرة 7 أو 11 أو 22 كيلووات تغطي 99% من احتياجاتك اليومية.",
      },
    ],
    sections: [
      {
        heading: {
          en: "Home Charging: 7kW vs 11kW vs 22kW",
          ar: "الشحن المنزلي: 7 أم 11 أم 22 كيلووات؟",
        },
        body: {
          en: "If your residence has single-phase electricity, a variable-amperage 7kW charger like the Zencar Model E-Pro safely charges most EVs overnight in 8–10 hours. Villas or garages with 3-phase lines can unlock 11kW or 22kW speeds using the Zencar C30 series.",
          ar: "إذا كانت كهرباء منزلك 1 فاز، فإن شاحن 7 كيلووات بأمبير متغير مثل Zencar Model E-Pro يشحن سيارتك بأمان خلال الليل. أما الفيلات والجراجات المزودة بـ 3 فاز فتستفيد من سرعات 11 أو 22 كيلووات مع سلسلة Zencar C30.",
        },
      },
      {
        heading: {
          en: "Choosing a Safe High-Current DC Adapter",
          ar: "كيف تختار محول شحن سريع DC آمن؟",
        },
        body: {
          en: "Never compromise on DC fast-charging adapters. High-current sessions push up to 400A; certified units like the Olink 400A CCS2-GBT adapter include dual temperature sensors and automatic safety cutoffs tested across Egypt's public charging networks.",
          ar: "لا تتهاون أبداً في جودة محول الشحن السريع DC لأن التيار يصل إلى 400 أمبير؛ المحولات المعتمدة مثل Olink 400A تحتوي على حساسات حرارة مزدوجة وفصل أمان تلقائي ومجرّبة على محطات الشحن في مصر.",
        },
      },
    ],
  },
  {
    slug: "byd-sealion-7-vs-mercedes-eqe-350",
    category: "ev_tech",
    categoryLabel: { en: "EV Comparisons", ar: "مقارنات السيارات الكهربائية" },
    image: "/images/cars/byd-sealion-7.jpg",
    date: "2026-11-15",
    readTime: { en: "4 min read", ar: "4 دقائق قراءة" },
    author: {
      en: "Rally EV Showroom Advisors",
      ar: "مستشارو معرض السيارات الكهربائية",
    },
    title: {
      en: "BYD Sealion 7 vs Mercedes EQE 350: Which Luxury EV Fits Your Drive?",
      ar: "مقارنة BYD Sealion 7 و Mercedes EQE 350: أيهما الأنسب لقيادتك في مصر؟",
    },
    excerpt: {
      en: "Comparing Egypt's two most requested electric vehicles across range, cabin tech, charging speed, and after-sales support.",
      ar: "مقارنة شاملة بين أكثر سيارتين كهربائيتين طلباً في مصر من حيث المدى، تقنيات المقصورة، سرعة الشحن، وخدمات ما بعد البيع.",
    },
    takeaways: [
      {
        en: "BYD Sealion 7 delivers explosive acceleration, Blade Battery safety, and unbeatable value-per-feature.",
        ar: "تتميز BYD Sealion 7 بتسارع رياضي قوي وأمان بطارية Blade وأعلى قيمة مقابل المواصفات.",
      },
      {
        en: "Mercedes-Benz EQE 350 offers whisper-quiet executive refinement, 4MATIC AWD options, and iconic prestige.",
        ar: "تقدم Mercedes EQE 350 هدوءاً وفخامة تنفيذية فائقة مع خيار الدفع الرباعي 4MATIC.",
      },
      {
        en: "Both models are fully supported with OEM diagnostics, software updates, and spare parts at Rally Motors Group.",
        ar: "كلا الموديلين مدعومان بالكامل بالصيانة الأصلية والسوفت وير وقطع الغيار لدى رالي موتورز جروب.",
      },
    ],
    sections: [
      {
        heading: {
          en: "Performance & Highway Range",
          ar: "الأداء ومدى القيادة على الطرق السريعة",
        },
        body: {
          en: "Whether commuting between 6th of October and New Cairo or cruising to the North Coast, both EVs easily exceed 550 km per charge. The Sealion 7 leans sportier with its coupe-SUV stance, while the EQE 350 prioritizes serene air-like ride comfort.",
          ar: "سواء للتنقل اليومي بين 6 أكتوبر والقاهرة الجديدة أو السفر للساحل الشمالي، تتجاوز كلتا السيارتين حاجز 550 كم في الشحنة الواحدة. تميل Sealion 7 للطابع الرياضي بينما تتفوق EQE 350 في العزل والراحة الفاخرة.",
        },
      },
    ],
  },
  {
    slug: "preserve-car-resale-value-egypt",
    category: "maintenance",
    categoryLabel: { en: "Maintenance & Value", ar: "الصيانة وحفظ القيمة" },
    image: "/images/services/body-paint.jpg",
    date: "2026-11-04",
    readTime: { en: "5 min read", ar: "5 دقائق قراءة" },
    author: {
      en: "Eng. Sherif Mansour · Luxury Center",
      ar: "م. شريف منصور · مركز السيارات الفاخرة",
    },
    title: {
      en: "5 Maintenance Habits That Boost Your Car's Resale Value by Up to 18%",
      ar: "5 عادات صيانة ترفع سعر إعادة بيع سيارتك بنسبة تصل إلى 18%",
    },
    excerpt: {
      en: "From documented Shell oil changes to factory-grade paint booth repairs and EV SoH reports — how smart owners protect their automotive investment.",
      ar: "من تغيير زيوت شل الموثق إلى الإصلاح في أفران دهان معتمدة وتقارير صحة البطارية — كيف يحمي المالكون الأذكياء استثمارهم.",
    },
    takeaways: [
      {
        en: "A complete digital maintenance log proves genuine mileage and responsible ownership.",
        ar: "سجل الصيانة الرقمي الموثق يثبت صحة العداد والاهتمام الحقيقي بالسيارة.",
      },
      {
        en: "Factory-grade paint matching preserves original body panels and passes paint-thickness inspections.",
        ar: "مطابقة الدهان بالكمبيوتر داخل فرن معتمد تحافظ على جودة الهيكل وتجتاز فحوصات البيع.",
      },
      {
        en: "Getting a 120-point pre-sale inspection builds instant buyer confidence.",
        ar: "تقرير الفحص الشامل قبل البيع يبني ثقة فورية لدى المشتري ويسرّع إتمام الصفقة.",
      },
    ],
    sections: [
      {
        heading: {
          en: "Documentation Is Your Biggest Negotiation Advantage",
          ar: "التوثيق هو أقوى ورقة في يدك عند البيع",
        },
        body: {
          en: "In Egypt's pre-owned luxury and EV market, buyers gladly pay a premium for vehicles with verified service histories, genuine spare parts, and clean diagnostic scans. Regular care at an integrated center pays for itself when it's time to upgrade.",
          ar: "في سوق السيارات المستعملة والكهربائية بمصر، يدفع المشتري بسعادة سعراً أعلى للسيارة التي تمتلك سجل صيانة موثق وقطع غيار أصلية وفحص كمبيوتر سليم. الصيانة المنتظمة في مركز متكامل تعود عليك بعائد حقيقي وقت التحديث.",
        },
      },
    ],
  },
];
