import {
  BookingRecord,
  BranchId,
  EVAccessory,
  EVCar,
  EVCharger,
  Language,
  LocalizedText,
  ServiceItem,
} from "@/types";

export const CONTACT_INFO = {
  phone: "01050000343",
  phoneHref: "tel:01050000343",
  email: "service@rallymotorsgroup.com",
  emailHref: "mailto:service@rallymotorsgroup.com",
  whatsappGeneralUrl:
    "https://wa.me/201050000343?text=General%20enquiry%0APlease%20tell%20us%20your%20car's%20model%20and%20what%20you%20need%2C%20so%20we%20can%20help%20you%20quickly.%0A",
  whatsappBase: "https://wa.me/201050000343",
};

export function buildWhatsAppInquiryUrl(message: string): string {
  return `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const BRANCHES: Record<BranchId, LocalizedText> = {
  "october-main": {
    en: "6th of October Main Center",
    ar: "المركز الرئيسي - مدينة 6 أكتوبر",
  },
  "luxury-center": {
    en: "Luxury Center",
    ar: "مركز السيارات الفاخرة",
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ev-maintenance",
    category: "ev_software",
    icon: "zap",
    image: "/images/services/ev-maintenance.jpg",
    isEV: true,
    title: {
      en: "EV Maintenance",
      ar: "صيانة السيارات الكهربائية",
    },
    description: {
      en: "Comprehensive scheduled maintenance, high-voltage system diagnostics, and thermal management checks for Xiaomi EV, Mercedes EQ, BYD, and BMW iX.",
      ar: "صيانة دورية شاملة وفحص أنظمة الجهد العالي والتبريد الحراري لسيارات شاومي، مرسيدس EQ، بي واي دي، وبي إم دبليو iX.",
    },
    highlight: { en: "EV Flagship", ar: "تخصص كهربائي" },
  },
  {
    id: "ev-battery-maintenance",
    category: "ev_software",
    icon: "battery",
    image: "/images/services/ev-maintenance.jpg",
    isEV: true,
    title: {
      en: "EV Battery Maintenance",
      ar: "صيانة بطاريات السيارات الكهربائية",
    },
    description: {
      en: "Cell-level health diagnostics, battery balancing, BMS calibration, and high-voltage pack cooling & module servicing.",
      ar: "فحص صحة الخلايا بدقة، موازنة البطارية، معايرة نظام إدارة البطارية (BMS)، وصيانة وحدات التبريد والجهد العالي.",
    },
    highlight: { en: "HV Certified", ar: "معتمد للجهد العالي" },
  },
  {
    id: "ev-software-update",
    category: "ev_software",
    icon: "cpu",
    image: "/images/services/ev-maintenance.jpg",
    isEV: true,
    title: {
      en: "EV Software Update",
      ar: "تحديث سوفت وير السيارات الكهربائية",
    },
    description: {
      en: "Official firmware upgrades, infotainment localization, ADAS calibration, and ECU module updates for Chinese and European EVs.",
      ar: "تحديثات البرمجيات الرسمية، تعريب وتطوير شاشات الترفيه، معايرة أنظمة القيادة الذكية، وتحديث وحدات التحكم.",
    },
  },
  {
    id: "coding-works",
    category: "ev_software",
    icon: "code",
    image: "/images/services/ev-maintenance.jpg",
    isEV: true,
    title: {
      en: "Coding Works",
      ar: "أعمال البرمجة والتكويد",
    },
    description: {
      en: "OEM feature activation, control unit programming, instrument cluster customization, and hidden comfort feature unlocking.",
      ar: "تفعيل المزايا الأصلية، برمجة وحدات التحكم الإلكترونية، تخصيص لوحة العدادات، وفتح المزايا المخفية للسيارة.",
    },
  },
  {
    id: "ev-warranty-services",
    category: "ev_software",
    icon: "shield",
    image: "/images/services/ev-maintenance.jpg",
    isEV: true,
    title: {
      en: "EV Warranty Services",
      ar: "خدمات ضمان السيارات الكهربائية",
    },
    description: {
      en: "Dedicated EV warranty coverage programs, periodic compliance inspections, and documented service histories protecting your investment.",
      ar: "برامج ضمان متخصصة للسيارات الكهربائية مع فحوصات دورية وسجل صيانة موثق لحماية استثمارك.",
    },
  },
  {
    id: "engineers-training",
    category: "care_training",
    icon: "graduation",
    image: "/images/services/academy-training.jpg",
    isEV: true,
    title: {
      en: "Engineers Training",
      ar: "تدريب المهندسين والفنيين",
    },
    description: {
      en: "Hands-on technical academy certifying automotive engineers in EV high-voltage safety, diagnostics, and modern mechatronics.",
      ar: "أكاديمية تدريب عملي معتمدة لتأهيل مهندسي السيارات في سلامة الجهد العالي، تشخيص الأعطال الكهربائية، والميكاترونكس.",
    },
    highlight: { en: "Academy", ar: "الأكاديمية" },
  },
  {
    id: "mechanical-works",
    category: "mechanical_body",
    icon: "wrench",
    image: "/images/services/mechanical-workshop.jpg",
    title: {
      en: "Mechanical Works",
      ar: "أعمال الميكانيكا",
    },
    description: {
      en: "Precision engine overhauls, drivetrain and gearbox repair, brake systems, and preventive mechanical care for luxury & modern vehicles.",
      ar: "عمرة وإصلاح المحركات وناقل الحركة، منظومة الفرامل، والصيانة الميكانيكية الدقيقة للسيارات الحديثة والفاخرة.",
    },
  },
  {
    id: "suspension-works",
    category: "mechanical_body",
    icon: "gauge",
    image: "/images/services/mechanical-workshop.jpg",
    title: {
      en: "Suspension Works",
      ar: "أعمال العفشة والتعليق",
    },
    description: {
      en: "Air suspension calibration, shock absorbers, control arms, steering racks, and precision alignment for smooth ride dynamics.",
      ar: "معايرة التعليق الهوائي، المساعدين، المقصات، علبة الدركسيون، وضبط الزوايا لثبات وراحة قيادة مثالية.",
    },
  },
  {
    id: "electrical-works",
    category: "mechanical_body",
    icon: "circuit",
    image: "/images/services/ev-maintenance.jpg",
    title: {
      en: "Electrical Works",
      ar: "أعمال الكهرباء",
    },
    description: {
      en: "Advanced fault tracing, wiring harness restoration, sensor diagnostics, alternators, and smart body control module repair.",
      ar: "تتبع الأعطال المتقدم، إصلاح الضفائر، فحص الحساسات، الدينامو، وإصلاح وحدات التحكم الكهربائية الذكية.",
    },
  },
  {
    id: "ac-service",
    category: "mechanical_body",
    icon: "wind",
    image: "/images/services/mechanical-workshop.jpg",
    title: {
      en: "AC Service",
      ar: "خدمة التكييف",
    },
    description: {
      en: "EV heat-pump & conventional AC servicing, precision refrigerant recharge, compressor overhaul, and cabin air purification.",
      ar: "صيانة تكييف السيارات الكهربائية والمضخات الحرارية والتقليدية، شحن الفريون بدقة، وإصلاح الكمبريسور.",
    },
  },
  {
    id: "tires-and-batteries-replacement",
    category: "mechanical_body",
    icon: "disc",
    image: "/images/services/mechanical-workshop.jpg",
    title: {
      en: "Tires and Batteries Replacement",
      ar: "تغيير الإطارات والبطاريات",
    },
    description: {
      en: "EV-rated low-rolling-resistance tires, laser wheel balancing, and premium 12V AGM/lithium auxiliary battery replacements.",
      ar: "إطارات معتمدة للسيارات الكهربائية، ترصيص بالليزر، واستبدال بطاريات 12 فولت AGM والليثيوم الأصلية.",
    },
  },
  {
    id: "body-and-paint-works",
    category: "mechanical_body",
    icon: "paintbrush",
    image: "/images/services/body-paint.jpg",
    title: {
      en: "Body and Paint Works",
      ar: "أعمال السمكرة والدهان",
    },
    description: {
      en: "Factory-grade paint booth, computerized color matching, aluminum & steel dent repair, and full collision restoration.",
      ar: "فرن دهان بمعايير المصنع، مطابقة ألوان بالكمبيوتر، استعدال الصاج والألومنيوم، وإصلاح الحوادث بالكامل.",
    },
  },
  {
    id: "pre-sale-inspection-service",
    category: "care_training",
    icon: "search",
    image: "/images/services/academy-training.jpg",
    title: {
      en: "Pre-Sale Inspection Service",
      ar: "خدمة الفحص قبل الشراء",
    },
    description: {
      en: "Multi-point bumper-to-bumper inspection including EV battery State-of-Health (SoH), paint thickness, and road test report.",
      ar: "فحص شامل من الصدام للصدام يشمل نسبة كفاءة بطارية الكهرباء (SoH)، قياس سمك الدهان، وتقرير فني مفصل.",
    },
  },
  {
    id: "shell-oils-offer",
    category: "care_training",
    icon: "droplet",
    image: "/images/services/mechanical-workshop.jpg",
    title: {
      en: "Shell Oils Offer",
      ar: "عروض زيوت شل",
    },
    description: {
      en: "Authentic Shell Helix synthetic motor oils and EV-compatible transmission fluids with complimentary multi-point safety check.",
      ar: "زيوت شل هيلكس التخليقية الأصلية وسوائل نواقل الحركة مع فحص أمان مجاني متعدد النقاط.",
    },
    highlight: { en: "Special Offer", ar: "عرض خاص" },
  },
  {
    id: "car-washing-and-polishing",
    category: "care_training",
    icon: "sparkles",
    image: "/images/services/body-paint.jpg",
    title: {
      en: "Car Washing And Polishing",
      ar: "غسيل وتلميع السيارات",
    },
    description: {
      en: "Showroom-grade detailing, paint correction, ceramic protection prep, and deep interior sanitization for a factory-fresh finish.",
      ar: "تنظيف وتلميع احترافي بمستوى صالات العرض، تصحيح الطلاء، تجهيز النانو سيراميك، وتعقيم المقصورة الداخلية.",
    },
  },
];

export const EV_CARS: EVCar[] = [
  {
    id: "mercedes-eqe-350-4matic-suv-2024",
    name: "Mercedes-Benz EQE 350 4MATIC SUV 2024",
    brand: "Mercedes-Benz EQ",
    year: "2024",
    image: "/images/cars/mercedes-eqe-suv.jpg",
    bodyStyle: { en: "Luxury Electric SUV", ar: "دفع رباعي كهربائية فاخرة" },
    range: "550 km WLTP",
    power: "288 hp · AWD",
    spec: "90.6 kWh · 4MATIC",
    battery: "90.6 kWh Lithium-Ion",
    acceleration: "6.6s (0–100 km/h)",
    chargingSpeed: "170 kW DC (10–80% in 32 min)",
    drivetrain: "Dual-Motor 4MATIC AWD",
    seating: "5 Passengers · Executive Cabin",
    accentFrom: "#0EA5E9",
    accentTo: "#1E3A8A",
    silhouette: "suv",
    description: {
      en: "Flagship dual-motor electric luxury SUV with MBUX intelligence, air-tuned comfort, and all-wheel traction.",
      ar: "سيارة SUV كهربائية فاخرة بمحركين ودفع رباعي ذكي 4MATIC مع نظام MBUX المتطور.",
    },
    highlights: [
      { en: "Dual-motor 4MATIC all-wheel drive with off-road mode", ar: "دفع رباعي ذكي 4MATIC بمحركين مع وضع الطرق الوعرة" },
      { en: "MBUX panoramic digital cockpit & 64-color ambient lighting", ar: "شاشة MBUX الرقمية مع إضاءة محيطية 64 لوناً" },
      { en: "Full Rally Motors Group EV warranty & XENTRY diagnostics support", ar: "دعم كامل من رالي موتورز جروب بالضمان وأجهزة فحص XENTRY" },
    ],
  },
  {
    id: "byd-sealion-7-2025",
    name: "BYD Sealion 7 2025",
    brand: "BYD",
    year: "2025",
    image: "/images/cars/byd-sealion-7.jpg",
    bodyStyle: { en: "Performance Coupe SUV", ar: "SUV كوبيه رياضية" },
    range: "567 km CLTC",
    power: "313–523 hp",
    spec: "Blade Battery · e-Platform 3.0",
    battery: "82.5 kWh BYD Blade LFP",
    acceleration: "4.5s (0–100 km/h AWD)",
    chargingSpeed: "230 kW DC Ultra-Fast",
    drivetrain: "RWD / Dual-Motor AWD",
    seating: "5 Passengers · Panoramic Glass",
    accentFrom: "#06B6D4",
    accentTo: "#0F172A",
    silhouette: "coupe",
    description: {
      en: "Sleek ocean-aesthetic performance SUV built on BYD's ultra-safe Blade Battery and Cell-to-Body architecture.",
      ar: "SUV رياضية بتصميم عصري مبنية على بطارية Blade فائقة الأمان ومنصة BYD 3.0 المتطورة.",
    },
    highlights: [
      { en: "Ultra-safe Blade Battery with Cell-to-Body (CTB) chassis rigidity", ar: "بطارية Blade فائقة الأمان مدمجة في الشاسيه CTB" },
      { en: "15.6-inch rotating DiLink touchscreen & Head-Up Display", ar: "شاشة 15.6 بوصة دوّارة مع عرض بيانات على الزجاج الأمامي" },
      { en: "Full Arabic/English software support & spare parts at Rally Motors", ar: "دعم كامل للسوفت وير وقطع الغيار الأصلية في رالي موتورز" },
    ],
  },
  {
    id: "mercedes-eqe-350-2024",
    name: "Mercedes EQE 350 2024",
    brand: "Mercedes-Benz EQ",
    year: "2024",
    image: "/images/cars/mercedes-eqe-sedan.jpg",
    bodyStyle: { en: "Executive Electric Sedan", ar: "سيدان كهربائية تنفيذية" },
    range: "620 km WLTP",
    power: "292 hp · RWD",
    spec: "90.6 kWh · Fast DC",
    battery: "90.6 kWh High-Density",
    acceleration: "6.4s (0–100 km/h)",
    chargingSpeed: "170 kW DC Fast Charge",
    drivetrain: "Rear-Wheel Drive (RWD)",
    seating: "5 Passengers · Burmester Audio",
    accentFrom: "#38BDF8",
    accentTo: "#1E293B",
    silhouette: "sedan",
    description: {
      en: "Aerodynamic executive sedan blending whisper-quiet refinement, long-distance range, and iconic Mercedes craftsmanship.",
      ar: "سيدان فاخرة بانسيابية هوائية فائقة ومدى طويل مع هدوء وفخامة مرسيدس المعروفة.",
    },
    highlights: [
      { en: "Ultra-low 0.22 Cd drag coefficient for 620 km long-distance cruising", ar: "انسيابية هوائية فائقة تمنح مدى قيادة يصل إلى 620 كم" },
      { en: "Active Ambient Lighting, Burmester 3D sound & rear-axle steering", ar: "إضاءة محيطية نشطة، نظام صوتي Burmester وتوجيه خلفي" },
      { en: "Serviced with OEM Mercedes EQ tools at 6th October & New Cairo", ar: "صيانة بأجهزة مرسيدس الأصلية في 6 أكتوبر والقاهرة الجديدة" },
    ],
  },
  {
    id: "byd-seagull-2025",
    name: "BYD Seagull 2025",
    brand: "BYD",
    year: "2025",
    image: "/images/cars/byd-seagull.jpg",
    bodyStyle: { en: "Smart Urban Hatchback", ar: "هاتشباك مدينة ذكية" },
    range: "405 km CLTC",
    power: "75 hp · FWD",
    spec: "38.8 kWh Blade",
    battery: "38.8 kWh BYD Blade LFP",
    acceleration: "4.9s (0–50 km/h City)",
    chargingSpeed: "40 kW DC (30–80% in 30 min)",
    drivetrain: "Front-Wheel Drive (FWD)",
    seating: "4 Passengers · Agile City EV",
    accentFrom: "#14B8A6",
    accentTo: "#0F172A",
    silhouette: "hatchback",
    description: {
      en: "Agile, economical daily EV designed for Egyptian city commutes with fast DC charging and smart cockpit tech.",
      ar: "سيارة كهربائية اقتصادية ورشيقة مثالية للتنقل اليومي داخل المدن مع شحن سريع وشاشة ذكية.",
    },
    highlights: [
      { en: "Ultra-low running cost per kilometer for daily Cairo & Giza commutes", ar: "أقل تكلفة تشغيل يومية للتنقل داخل القاهرة والجيزة" },
      { en: "Compact footprint with 10.1-inch rotating screen & keyless NFC entry", ar: "حجم عملي مع شاشة دوّارة 10.1 بوصة ودخول ذكي NFC" },
      { en: "Compatible with Zencar 7kW GB/T home chargers & Olink DC adapters", ar: "متوافقة مع شواحن Zencar المنزلية ومحولات Olink السريعة" },
    ],
  },
  {
    id: "byd-song-l-2025",
    name: "BYD Song L 2025",
    brand: "BYD",
    year: "2025",
    image: "/images/cars/byd-song-l.jpg",
    bodyStyle: { en: "Fastback Electric SUV", ar: "SUV فاست باك رياضية" },
    range: "662 km CLTC",
    power: "313 hp · DiSus-C",
    spec: "87 kWh · Frameless Doors",
    battery: "87.04 kWh BYD Blade",
    acceleration: "6.9s (0–100 km/h RWD)",
    chargingSpeed: "140 kW DC Fast Charge",
    drivetrain: "RWD · DiSus-C Intelligent Damping",
    seating: "5 Passengers · Sport Seats",
    accentFrom: "#0EA5E9",
    accentTo: "#EF4444",
    silhouette: "coupe",
    description: {
      en: "Head-turning fastback silhouette featuring frameless doors, active rear spoiler, and intelligent DiSus-C damping.",
      ar: "تصميم فاست باك رياضي بأبواب بدون إطار، جناح خلفي نشط، ونظام تعليق ذكي DiSus-C.",
    },
    highlights: [
      { en: "Frameless sport doors & speed-activated electric rear spoiler", ar: "أبواب رياضية بدون إطار وجناح خلفي كهربائي نشط" },
      { en: "DiSus-C intelligent suspension adapts smoothly to Egyptian roads", ar: "نظام تعليق ذكي DiSus-C يتكيف بسلاسة مع الطرق المصرية" },
      { en: "Impressive 662 km range for highway trips (Sahel, Sokhna, Alex)", ar: "مدى يصل إلى 662 كم مثالي للسفر للساحل والسخنة والإسكندرية" },
    ],
  },
  {
    id: "mercedes-eqa-260",
    name: "Mercedes EQA 260",
    brand: "Mercedes-Benz EQ",
    year: "2024",
    image: "/images/cars/mercedes-eqa.jpg",
    bodyStyle: { en: "Compact Luxury SUV", ar: "SUV مدمجة فاخرة" },
    range: "619 km CLTC",
    power: "190 hp · FWD",
    spec: "73.5 kWh · MBUX",
    battery: "73.5 kWh Lithium-Ion",
    acceleration: "8.6s (0–100 km/h)",
    chargingSpeed: "100 kW DC Fast Charge",
    drivetrain: "Front-Wheel Drive (FWD)",
    seating: "5 Passengers · Urban Luxury",
    accentFrom: "#0284C7",
    accentTo: "#334155",
    silhouette: "suv",
    description: {
      en: "Versatile compact electric SUV combining effortless urban agility, ambient cabin luxury, and impressive efficiency.",
      ar: "سيارة SUV كهربائية مدمجة تجمع بين سهولة القيادة اليومية والفخامة الداخلية وكفاءة المدى.",
    },
    highlights: [
      { en: "Signature Mercedes-EQ star grille & full-width LED light bands", ar: "شبكة مرسيدس EQ المضيئة مع شريط إضاءة LED كامل" },
      { en: "Dual 10.25-inch widescreen MBUX cockpit with voice assistant", ar: "شاشتان 10.25 بوصة بنظام MBUX ومساعد صوتي ذكي" },
      { en: "Full preventive maintenance & software care at Rally Motors", ar: "صيانة دورية وتحديثات سوفت وير كاملة في رالي موتورز" },
    ],
  },
  {
    id: "bmw-ix3",
    name: "BMW iX3",
    brand: "BMW i",
    year: "2024",
    image: "/images/cars/bmw-ix3.jpg",
    bodyStyle: { en: "Sport Activity EV", ar: "SUV رياضية كهربائية" },
    range: "535 km CLTC",
    power: "286 hp · RWD",
    spec: "80 kWh · eDrive Gen5",
    battery: "80 kWh High-Voltage Pack",
    acceleration: "6.8s (0–100 km/h)",
    chargingSpeed: "150 kW DC (10–80% in 34 min)",
    drivetrain: "Rear-Wheel Drive · M-Sport",
    seating: "5 Passengers · Vernasca Leather",
    accentFrom: "#2563EB",
    accentTo: "#0F172A",
    silhouette: "suv",
    description: {
      en: "Pure BMW driving dynamics powered by 5th-generation eDrive technology, adaptive recuperation, and M-Sport poise.",
      ar: "متعة قيادة BMW الأصيلة مع الجيل الخامس من تقنية eDrive ونظام استعادة الطاقة الذكي.",
    },
    highlights: [
      { en: "5th-generation BMW eDrive motor with adaptive regenerative braking", ar: "الجيل الخامس من محرك BMW eDrive مع استعادة طاقة ذكية" },
      { en: "BMW Live Cockpit Professional, Driving Assistant Pro & panoramic roof", ar: "مقصورة BMW الرقمية الاحترافية وسقف بانوراما" },
      { en: "OEM BMW coding, CarPlay activation & HV servicing at Rally Motors", ar: "تفعيل CarPlay والتكويد الأصلي وصيانة الجهد العالي في رالي موتورز" },
    ],
  },
];

export const EV_CHARGERS: EVCharger[] = [
  {
    id: "zencar-model-e-pro-7kw-gbt",
    name: "Zencar Model E-Pro 5M - 2 input - 7kw - GBT",
    image: "/images/products/zencar-wallbox.jpg",
    priceEgp: 14500,
    inStock: true,
    power: "7 kW",
    connector: "GB/T",
    cableLength: "5 Meters",
    protection: "IP66 Waterproof · Over-Temp & Leakage Protection",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "Dual-Input Smart Charger", ar: "شاحن ذكي بمدخلين" },
    phase: { en: "Single Phase · 32A", ar: "أحادي الطور · 32 أمبير" },
    description: {
      en: "Dual-input 7kW GB/T charger with smart current adjustment, LCD telemetry screen, and multi-layer thermal protection.",
      ar: "شاحن GB/T بقدرة 7 كيلووات بمدخلين مع تحكم ذكي في الأمبير وشاشة عرض وحماية حرارية متعددة.",
    },
    features: [
      { en: "Dual input adapter (standard 16A socket + 32A industrial blue CEE)", ar: "مدخلان للتوصيل (فيشة عادية 16 أمبير + فيشة صناعية 32 أمبير)" },
      { en: "Selectable amperage (8A / 10A / 13A / 16A / 24A / 32A) on live LCD", ar: "تحكم في شدة التيار (8 حتى 32 أمبير) عبر شاشة LCD" },
      { en: "Delay timer & real-time voltage, temperature, and kWh telemetry", ar: "مؤقت تشغيل ذكي مع عرض الفولت والحرارة والكيلووات" },
    ],
    boxContents: [
      { en: "Zencar Model E-Pro 7kW GB/T Charger (5M)", ar: "شاحن Zencar Model E-Pro بقدرة 7 كيلووات (5 متر)" },
      { en: "Dual Input Adapter Plugs + Carrying Bag", ar: "وصلتا الإدخال + حقيبة حمل متينة" },
      { en: "Wall Mount Bracket & User Manual", ar: "حامل تثبيت للحائط ودليل الاستخدام" },
    ],
  },
  {
    id: "zencar-c30-22kw-type2",
    name: "Zencar C30 - 22kw - Type 2 - Portable Charger - 5M",
    image: "/images/products/zencar-portable-c30.jpg",
    priceEgp: 22900,
    inStock: true,
    power: "22 kW",
    connector: "Type 2",
    cableLength: "5 Meters",
    protection: "IP66 Weatherproof · RCD Type A + 6mA DC",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "High-Speed Portable", ar: "شاحن متنقل فائق السرعة" },
    phase: { en: "3-Phase · 32A", ar: "ثلاثي الطور · 32 أمبير" },
    description: {
      en: "Ultra-fast 22kW 3-phase portable Type 2 charger ideal for European EVs like Mercedes EQ and BMW iX3.",
      ar: "شاحن متنقل فائق السرعة 22 كيلووات ثلاثي الطور مثالي لسيارات مرسيدس EQ وبي إم دبليو Type 2.",
    },
    features: [
      { en: "Full 22kW 3-phase AC charging speed for European Type 2 EVs", ar: "سرعة شحن كاملة 22 كيلووات 3 فاز للسيارات الأوروبية Type 2" },
      { en: "Built-in RCD Type A + 6mA DC leakage & surge protection", ar: "حماية مدمجة ضد تسرب التيار وارتفاع الفولت" },
      { en: "Rugged portable housing with OLED display & scheduled charging", ar: "تصميم متنقل شديد التحمل مع شاشة ومؤقت شحن" },
    ],
    boxContents: [
      { en: "Zencar C30 22kW Type 2 Portable Charger (5M)", ar: "شاحن Zencar C30 بقدرة 22 كيلووات Type 2" },
      { en: "Heavy-Duty Hard Carrying Case", ar: "حقيبة حمل مبطنة شديدة التحمل" },
      { en: "Wall Holster & Warranty Card", ar: "حامل حائط وبطاقة الضمان" },
    ],
  },
  {
    id: "zencar-c30-11kw-gbt",
    name: "Zencar C30 - 11kw - GBT - Portable Charger - 5M",
    image: "/images/products/zencar-portable-c30.jpg",
    priceEgp: 18500,
    inStock: true,
    power: "11 kW",
    connector: "GB/T",
    cableLength: "5 Meters",
    protection: "IP66 Weatherproof · Smart Thermal Sensor",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "3-Phase Portable", ar: "شاحن متنقل 3 فاز" },
    phase: { en: "3-Phase · 16A", ar: "ثلاثي الطور · 16 أمبير" },
    description: {
      en: "Reliable 11kW 3-phase GB/T portable charging unit with IP66 weather resistance and scheduled charging timer.",
      ar: "شاحن متنقل GB/T بقدرة 11 كيلووات ثلاثي الطور مقاوم للعوامل الجوية IP66 مع مؤقت شحن ذكي.",
    },
    features: [
      { en: "Balanced 11kW 3-phase charging ideal for villas and garages in Egypt", ar: "شحن متوازن 11 كيلووات 3 فاز مثالي للفيلات والجراجات" },
      { en: "Auto-throttling thermal protection for hot summer charging", ar: "حماية حرارية ذكية للشحن الآمن في الصيف" },
      { en: "Compatible with BYD, Xiaomi EV, VW ID (China), and all GB/T EVs", ar: "متوافق مع BYD وشاومي وVW ID وجميع سيارات GB/T" },
    ],
    boxContents: [
      { en: "Zencar C30 11kW GB/T Portable Charger (5M)", ar: "شاحن Zencar C30 بقدرة 11 كيلووات GB/T" },
      { en: "Protective Carrying Case & Strap", ar: "حقيبة حمل مبطنة" },
      { en: "Installation Guide & Warranty Card", ar: "دليل التشغيل وبطاقة الضمان" },
    ],
  },
  {
    id: "zencar-c20-model-e-gbt-7kw",
    name: "Zencar C20 / Model E GBT 7kW 5M (Variable)",
    image: "/images/products/zencar-wallbox.jpg",
    priceEgp: 13200,
    inStock: true,
    power: "7 kW",
    connector: "GB/T",
    cableLength: "5 Meters",
    protection: "IP65 Weather Resistant · Over-Current Safe",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "Variable Amperage", ar: "أمبير متغير" },
    phase: { en: "Single Phase · Adjustable", ar: "أحادي الطور · قابل للتعديل" },
    description: {
      en: "Flexible variable-current 7kW GB/T charger that adapts effortlessly to residential outlets and dedicated garage lines.",
      ar: "شاحن GB/T بقدرة 7 كيلووات بأمبير متغير يتكيف بسهولة مع الكهرباء المنزلية وخطوط الجراج المخصصة.",
    },
    features: [
      { en: "Variable current selection prevents household breaker tripping", ar: "أمبير متغير يمنع فصل القاطع الكهربائي المنزلي" },
      { en: "Clear digital display showing live kW, amps, and session duration", ar: "شاشة رقمية واضحة لعرض الأمبير والقدرة ومدة الشحن" },
      { en: "5-meter flexible TPU cable resistant to crushing and heat", ar: "كابل 5 متر مرن ومقاوم للحرارة والضغط" },
    ],
    boxContents: [
      { en: "Zencar C20 / Model E 7kW GB/T Charger (5M)", ar: "شاحن Zencar C20 بقدرة 7 كيلووات GB/T" },
      { en: "Travel Storage Bag & User Guide", ar: "حقيبة تخزين ودليل المستخدم" },
    ],
  },
  {
    id: "zencar-c10-3-5kw-gbt-10m",
    name: "Zencar C10 - 3.5kw - GBT - Portable Charger - 10M",
    image: "/images/products/zencar-wallbox.jpg",
    priceEgp: 10800,
    inStock: true,
    power: "3.5 kW",
    connector: "GB/T",
    cableLength: "10 Meters",
    protection: "IP65 · Groundless Mode Supported",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "Extended-Reach Portable", ar: "شاحن متنقل كابل طويل" },
    phase: { en: "Single Phase · 16A", ar: "أحادي الطور · 16 أمبير" },
    description: {
      en: "Extra-long 10-meter portable GB/T charger for convenient home or travel charging from standard household sockets.",
      ar: "شاحن GB/T متنقل بكابل طويل 10 متر للشحن المريح في المنزل أو أثناء السفر من الفيشة العادية.",
    },
    features: [
      { en: "Extra-long 10-meter cable reaches distant parking spots effortlessly", ar: "كابل طويل 10 متر يصل بسهولة لأماكن الركن البعيدة" },
      { en: "Plugs directly into standard 220V 16A residential sockets", ar: "يعمل مباشرة على الفيشة المنزلية العادية 220 فولت" },
      { en: "Ideal emergency & travel backup charger to keep in your trunk", ar: "مثالي كشاحن سفر وطوارئ دائم داخل شنطة السيارة" },
    ],
    boxContents: [
      { en: "Zencar C10 3.5kW GB/T Charger (10M)", ar: "شاحن Zencar C10 بقدرة 3.5 كيلووات (10 متر)" },
      { en: "Heavy-Duty Zippered Carry Bag", ar: "حقيبة حمل بسوستة متينة" },
    ],
  },
  {
    id: "zencar-ac-charging-cable-3phase-5m",
    name: "Zencar AC Charging Cable - 3 Phase - 5m",
    image: "/images/products/zencar-cable.jpg",
    priceEgp: 8900,
    inStock: true,
    power: "Up to 22 kW",
    connector: "AC 3-Phase",
    cableLength: "5 Meters",
    protection: "IP55 Dust & Water Resistant · Silver-Plated Pins",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    type: { en: "Public & Wallbox Cable", ar: "كابل شحن للمحطات والمنزل" },
    phase: { en: "3-Phase · Heavy Duty", ar: "ثلاثي الطور · شديد التحمل" },
    description: {
      en: "Heavy-duty 3-phase AC charging cable engineered for public AC charging stations and home wallboxes.",
      ar: "كابل شحن AC ثلاثي الطور شديد التحمل مصمم لمحطات الشحن العامة وشواحن الحائط المنزلية.",
    },
    features: [
      { en: "Supports up to 22kW (32A 3-Phase) public AC & wallbox stations", ar: "يدعم حتى 22 كيلووات في محطات الشحن العامة وشواحن الحائط" },
      { en: "Silver-plated copper alloy pins for lower heat & maximum conductivity", ar: "أطراف نحاسية مطلية بالفضة لأعلى كفاءة وتقليل الحرارة" },
      { en: "Flame-retardant TPU jacket built for over 10,000 plug cycles", ar: "غلاف TPU مقاوم للحرارة ومصمم لأكثر من 10,000 دورة توصيل" },
    ],
    boxContents: [
      { en: "Zencar 3-Phase AC Charging Cable (5M)", ar: "كابل شحن Zencar ثلاثي الطور (5 متر)" },
      { en: "Protective Dust Caps & Storage Bag", ar: "أغطية حماية من الأتربة وحقيبة تخزين" },
    ],
  },
];

export const EV_ACCESSORIES: EVAccessory[] = [
  {
    id: "wizcar-m3-pro-media-player",
    name: "Wizcar M3 Pro Media Player",
    image: "/images/products/wizcar-m3-pro.jpg",
    priceEgp: 7800,
    inStock: true,
    compatibility: {
      en: "BYD · Chinese EVs · Android/CarPlay",
      ar: "بي واي دي · السيارات الصينية · CarPlay",
    },
    category: { en: "Smart Infotainment", ar: "ترفيه وشاشات ذكية" },
    highlight: "Wireless CarPlay & Android Auto",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    description: {
      en: "Plug-and-play AI media box adding wireless Apple CarPlay, Android Auto, YouTube, and Arabic/English navigation to EV screens.",
      ar: "جهاز ذكي للتوصيل المباشر يضيف Apple CarPlay و Android Auto اللاسلكي والخرائط والتطبيقات لشاشة السيارة.",
    },
    features: [
      { en: "Instant wireless Apple CarPlay & Android Auto via factory USB port", ar: "تشغيل لاسلكي فوري لـ Apple CarPlay و Android Auto عبر منفذ USB" },
      { en: "Zero wire cutting — 100% safe for your vehicle's factory warranty", ar: "بدون أي قطع أسلاك — آمن 100% على ضمان السيارة" },
      { en: "Supports Google Maps, Waze, Spotify, YouTube & steering wheel buttons", ar: "يدعم خرائط جوجل وWaze وYouTube وأزرار الطارة الأصلية" },
    ],
    boxContents: [
      { en: "Wizcar M3 Pro AI Media Player Unit", ar: "جهاز Wizcar M3 Pro الذكي" },
      { en: "USB-C & USB-A Data Cables", ar: "كابلات توصيل USB-C و USB-A" },
      { en: "Quick Setup Guide", ar: "دليل التشغيل السريع" },
    ],
  },
  {
    id: "olink-400a-ccs2-gbt-adapter",
    name: "Olink 400A CCS2-GBT Adapter",
    image: "/images/products/ccs2-gbt-adapter.jpg",
    priceEgp: 26500,
    inStock: true,
    compatibility: {
      en: "CCS2 DC Fast Stations → GB/T EVs",
      ar: "محطات CCS2 السريعة ← سيارات GB/T",
    },
    category: { en: "DC Fast Charging Adapter", ar: "محول شحن سريع DC" },
    highlight: "400A · High-Power DC",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    description: {
      en: "High-current 400A DC fast-charging adapter allowing GB/T electric vehicles to charge at Egypt's CCS2 public fast-charging network.",
      ar: "محول شحن سريع DC بقدرة 400 أمبير يتيح للسيارات ذات منفذ GB/T الشحن من محطات CCS2 السريعة في مصر.",
    },
    features: [
      { en: "Rated up to 400A / 1000V DC for ultra-rapid highway fast charging", ar: "يدعم حتى 400 أمبير / 1000 فولت للشحن فائق السرعة على الطرق السريعة" },
      { en: "Dual-channel temperature monitoring with automatic safety cutoff", ar: "حساسات حرارة مزدوجة مع فصل أمان تلقائي" },
      { en: "Tested on Egypt's Infinity, Sha7en, and highway DC fast chargers", ar: "مجرّب ومعتمد على محطات إنفينيتي وشاحن السريعة في مصر" },
    ],
    boxContents: [
      { en: "Olink 400A CCS2 to GB/T DC Fast Adapter", ar: "محول Olink 400A من CCS2 إلى GB/T" },
      { en: "Shockproof Hard Carrying Case", ar: "حقيبة صلبة مقاومة للصدمات" },
      { en: "Firmware Update Cable & Manual", ar: "كابل التحديث ودليل الاستخدام" },
    ],
  },
  {
    id: "ccs2-to-ccs1-adapter",
    name: "CCS2 to CCS1 Adapter",
    image: "/images/products/ccs2-ccs1-adapter.jpg",
    priceEgp: 11900,
    inStock: true,
    compatibility: {
      en: "CCS2 Stations → US/CCS1 EVs",
      ar: "محطات CCS2 ← السيارات الأمريكية CCS1",
    },
    category: { en: "DC/AC Station Adapter", ar: "محول محطات الشحن" },
    highlight: "High-Voltage Certified",
    warranty: { en: "1 Year Official Warranty", ar: "ضمان رسمي لمدة سنة" },
    description: {
      en: "Precision-engineered CCS2 to CCS1 adapter enabling US-spec electric vehicles to connect seamlessly to European/Egyptian CCS2 chargers.",
      ar: "محول دقيق من CCS2 إلى CCS1 يمكّن السيارات الكهربائية ذات المواصفات الأمريكية من الشحن في محطات CCS2.",
    },
    features: [
      { en: "Up to 250A / 1000V DC high-voltage fast charging compatibility", ar: "يدعم شحن سريع حتى 250 أمبير / 1000 فولت DC" },
      { en: "Mechanical locking latch ensures safe, arc-free connection", ar: "قفل ميكانيكي محكم لضمان توصيل آمن تماماً" },
      { en: "Flame-retardant UL94 V-0 housing with silver-plated contacts", ar: "هيكل مقاوم للحريق مع أطراف توصيل مطلية بالفضة" },
    ],
    boxContents: [
      { en: "CCS2 to CCS1 High-Voltage Adapter", ar: "محول CCS2 إلى CCS1 للجهد العالي" },
      { en: "Protective Zippered Pouch", ar: "حقيبة حفظ مبطنة" },
    ],
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "seed-104",
    trackingCode: "RMG-104",
    fullName: "Karim El-Masry",
    phone: "01012345678",
    email: "karim.masry@example.com",
    vehicleModel: "BYD Sealion 7",
    vehicleColor: "Atlantis Grey",
    mileage: "12,400",
    branch: "october-main",
    serviceId: "ev-maintenance",
    preferredDate: "2026-12-09",
    description: "10,000 km periodic EV inspection, battery health check & software update.",
    stage: 1,
    createdAt: "2026-12-08T10:15:00Z",
    isSeeded: true,
    assignedEngineer: {
      en: "Eng. Mostafa Adel (HV EV Lead)",
      ar: "م. مصطفى عادل (مهندس الجهد العالي)",
    },
    bayNumber: "EV-BAY #04",
    estimatedPickup: {
      en: "Today · 5:30 PM",
      ar: "اليوم · 5:30 مساءً",
    },
    batterySoH: "99.1%",
    diagnostics: [
      { label: { en: "High-Voltage Battery Pack (SoH)", ar: "فحص بطارية الجهد العالي (SoH)" }, status: "passed", value: "99.1% Optimal" },
      { label: { en: "Thermal Cooling & Heat Pump", ar: "منظومة التبريد والمضخة الحرارية" }, status: "passed", value: "Normal · 31°C" },
      { label: { en: "ECU & Infotainment Firmware", ar: "تحديث وحدات التحكم والسوفت وير" }, status: "in_progress", value: "Updating v2.4" },
      { label: { en: "Brake Pads & Regen Calibration", ar: "الفرامل ومعايرة استعادة الطاقة" }, status: "pending", value: "Queued" },
    ],
    stageNotes: [
      { en: "Checked in at 10:15 AM — full exterior & OBD scan logged.", ar: "تم الاستلام 10:15 ص وتسجيل الفحص المبدئي والكمبيوتر." },
      { en: "Active on EV-BAY #04 — running BYD OEM firmware update & coolant flush.", ar: "السيارة على باكية EV-BAY #04 — جاري تحديث السوفت وير وفحص التبريد." },
      { en: "Final road test & ADAS sensor verification scheduled next.", ar: "مجدول اختبار القيادة النهائي ومعايرة الحساسات." },
      { en: "Complimentary wash & delivery bay handoff upon completion.", ar: "غسيل مجاني وتسليم في منطقة التسليم عند الانتهاء." },
    ],
  },
  {
    id: "seed-109",
    trackingCode: "RMG-109",
    fullName: "Nourhan Tarek",
    phone: "01198765432",
    email: "nourhan.t@example.com",
    vehicleModel: "Mercedes EQE 350",
    vehicleColor: "Obsidian Black",
    mileage: "24,800",
    branch: "luxury-center",
    serviceId: "ev-battery-maintenance",
    preferredDate: "2026-12-09",
    description: "High-voltage battery balancing, thermal coolant check, and brake fluid service.",
    stage: 2,
    createdAt: "2026-12-08T14:30:00Z",
    isSeeded: true,
    assignedEngineer: {
      en: "Eng. Sherif Mansour (Mercedes EQ Specialist)",
      ar: "م. شريف منصور (خبير مرسيدس EQ)",
    },
    bayNumber: "LUX-BAY #02",
    estimatedPickup: {
      en: "Today · 3:00 PM",
      ar: "اليوم · 3:00 عصراً",
    },
    batterySoH: "97.8%",
    diagnostics: [
      { label: { en: "Cell Voltage Balancing (BMS)", ar: "موازنة خلايا البطارية (BMS)" }, status: "passed", value: "Δ 0.008V" },
      { label: { en: "HV Insulation Resistance Test", ar: "اختبار عزل الجهد العالي" }, status: "passed", value: "> 500 MΩ" },
      { label: { en: "Brake Fluid & Air Suspension", ar: "زيت الفرامل والتعليق الهوائي" }, status: "passed", value: "Calibrated" },
      { label: { en: "Final Road Test & QC Sign-Off", ar: "اختبار الطريق واعتماد الجودة" }, status: "in_progress", value: "In Progress" },
    ],
    stageNotes: [
      { en: "Received at Luxury Center — XENTRY diagnostics completed.", ar: "تم الاستلام في مركز السيارات الفاخرة وإجراء فحص XENTRY." },
      { en: "Cell balancing & dielectric coolant top-up completed.", ar: "تم الانتهاء من موازنة الخلايا وفحص سائل التبريد." },
      { en: "Currently under senior QC inspection & dynamic road verification.", ar: "حالياً في مرحلة فحص الجودة النهائية واختبار الثبات." },
      { en: "Ready for VIP delivery shortly.", ar: "جاهزة للاستلام قريباً." },
    ],
  },
  {
    id: "seed-112",
    trackingCode: "RMG-112",
    fullName: "Tamer Hassanein",
    phone: "01223456789",
    email: "tamer.h@example.com",
    vehicleModel: "BMW iX3",
    vehicleColor: "Mineral White",
    mileage: "31,200",
    branch: "luxury-center",
    serviceId: "coding-works",
    preferredDate: "2026-12-10",
    description: "OEM CarPlay activation, ADAS module calibration, and full exterior polish.",
    stage: 3,
    createdAt: "2026-12-09T08:00:00Z",
    isSeeded: true,
    assignedEngineer: {
      en: "Eng. Omar Fathy (OEM Coding Lead)",
      ar: "م. عمر فتحي (خبير البرمجة والتكويد)",
    },
    bayNumber: "DELIVERY BAY",
    estimatedPickup: {
      en: "Ready Now",
      ar: "جاهزة للاستلام الآن",
    },
    batterySoH: "96.5%",
    diagnostics: [
      { label: { en: "OEM CarPlay & Region Coding", ar: "تفعيل CarPlay والبرمجة الأصلية" }, status: "passed", value: "Activated" },
      { label: { en: "ADAS Camera & Radar Calibration", ar: "معايرة كاميرات ورادار القيادة الذكية" }, status: "passed", value: "Verified" },
      { label: { en: "12V Auxiliary Battery Health", ar: "حالة البطارية المساعدة 12 فولت" }, status: "passed", value: "100% Good" },
      { label: { en: "Showroom Wash & Detailing", ar: "غسيل وتلميع صالة العرض" }, status: "passed", value: "Completed" },
    ],
    stageNotes: [
      { en: "Vehicle checked in and full ECU backup created.", ar: "تم الاستلام وأخذ نسخة احتياطية كاملة لوحدات التحكم." },
      { en: "OEM coding & ADAS calibration completed with zero fault codes.", ar: "تم التكويد والمعايرة بنجاح بدون أي أعطال." },
      { en: "Passed 40-point quality control & detailing polish.", ar: "اجتازت فحص الجودة الشامل والتلميع." },
      { en: "Keys & digital report ready at reception desk.", ar: "المفاتيح والتقرير الفني جاهزة في الاستقبال." },
    ],
  },
];

export const TRACKER_STAGES: {
  title: LocalizedText;
  subtitle: LocalizedText;
}[] = [
  {
    title: { en: "Received & Inspected", ar: "تم الاستلام والفحص" },
    subtitle: {
      en: "Vehicle checked in & initial diagnostics logged",
      ar: "تم استلام السيارة وتسجيل الفحص المبدئي",
    },
  },
  {
    title: { en: "In Workshop", ar: "داخل الورشة" },
    subtitle: {
      en: "Certified engineers actively servicing your vehicle",
      ar: "المهندسون المعتمدون يعملون على صيانة سيارتك",
    },
  },
  {
    title: { en: "Quality Check", ar: "فحص الجودة" },
    subtitle: {
      en: "Final road test, safety & diagnostic verification",
      ar: "اختبار نهائي وفحص الأمان والجودة الشاملة",
    },
  },
  {
    title: { en: "Ready for Pickup", ar: "جاهزة للاستلام" },
    subtitle: {
      en: "Detailed, verified, and ready at the delivery bay",
      ar: "تم الانتهاء والتجهيز وجاهزة للاستلام الآن",
    },
  },
];

export const UI_TEXT: Record<
  Language,
  {
    brandName: string;
    tagline: string;
    locationBadge: string;
    nav: {
      services: string;
      discoverEv: string;
      bookService: string;
      trackCar: string;
      contactUs: string;
      customerView: string;
      adminDashboard: string;
      switchToLight: string;
      switchToDark: string;
    };
    hero: {
      eyebrow: string;
      headlineStart: string;
      headlineAccent: string;
      headlineEnd: string;
      subheadline: string;
      ctaBook: string;
      ctaDiscover: string;
      ctaWhatsapp: string;
      specialistsLabel: string;
      hubTitle: string;
      hubSubtitle: string;
      hvReady: string;
      diagnosticsLive: string;
      stats: { value: string; label: string }[];
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tabs: {
        all: string;
        ev_software: string;
        mechanical_body: string;
        care_training: string;
      };
      bookBtn: string;
      showingCount: string;
    };
    evCatalog: {
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      tabs: {
        cars: string;
        chargers: string;
        accessories: string;
      };
      inquireCarBtn: string;
      orderItemBtn: string;
      noResults: string;
      resetSearch: string;
      availableEgypt: string;
      specRange: string;
      specPower: string;
      specCable: string;
      specConnector: string;
      specCompatibility: string;
    };
    booking: {
      eyebrow: string;
      title: string;
      subtitle: string;
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      vehicleModel: string;
      vehicleModelPlaceholder: string;
      vehicleColor: string;
      vehicleColorPlaceholder: string;
      mileage: string;
      mileagePlaceholder: string;
      branch: string;
      serviceType: string;
      preferredDate: string;
      description: string;
      descriptionPlaceholder: string;
      submitBtn: string;
      quickContactTitle: string;
      whyTitle: string;
      whyPoints: string[];
      emergencyTitle: string;
      emergencyBadge: string;
      emergencyDesc: string;
      emergencyCall: string;
      modalTitle: string;
      modalSubtitle: string;
      modalCodeLabel: string;
      modalTrackBtn: string;
      modalCloseBtn: string;
    };
    tracker: {
      eyebrow: string;
      title: string;
      subtitle: string;
      inputPlaceholder: string;
      searchBtn: string;
      quickChipsLabel: string;
      notFoundTitle: string;
      notFoundDesc: string;
      vehicleLabel: string;
      serviceLabel: string;
      branchLabel: string;
      customerLabel: string;
      dateLabel: string;
      currentStageLabel: string;
      liveSyncBadge: string;
    };
    admin: {
      eyebrow: string;
      title: string;
      subtitle: string;
      backToCustomer: string;
      kpiActiveWorkshop: string;
      kpiPendingRequests: string;
      kpiEvServices: string;
      kpiEvInquiries: string;
      tableTitle: string;
      searchPlaceholder: string;
      colCode: string;
      colCustomer: string;
      colVehicle: string;
      colService: string;
      colBranch: string;
      colStatus: string;
      colAction: string;
      advanceBtn: string;
      completedLabel: string;
      resetDemoBtn: string;
      noBookings: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      callTitle: string;
      callDesc: string;
      callBtn: string;
      waTitle: string;
      waDesc: string;
      waBtn: string;
      emailTitle: string;
      emailDesc: string;
      emailBtn: string;
      locationTitle: string;
      locationDesc: string;
      hoursLabel: string;
      hoursValue: string;
    };
    footer: {
      about: string;
      quickLinks: string;
      contactHeading: string;
      rights: string;
    };
    floatingWaTooltip: string;
  }
> = {
  en: {
    brandName: "RALLY MOTORS GROUP",
    tagline: "#YourPowerOnTheRoad",
    locationBadge: "6th of October City, Egypt",
    nav: {
      services: "Services",
      discoverEv: "Discover EV",
      bookService: "Book a Service",
      trackCar: "Track Car",
      contactUs: "Contact Us",
      customerView: "Customer View",
      adminDashboard: "Admin Dashboard",
      switchToLight: "Switch to Light Mode",
      switchToDark: "Switch to Dark Mode",
    },
    hero: {
      eyebrow: "6th of October City · EV Specialist Hub & Automotive Center",
      headlineStart: "Next-Gen ",
      headlineAccent: "Electric Vehicle",
      headlineEnd: " & Luxury Auto Mastery",
      subheadline:
        "Egypt's integrated automotive center specializing in Xiaomi EV, Mercedes EQ, BYD, and BMW iX — uniting high-voltage EV engineering, luxury car maintenance, EV sales showroom, and certified engineer training under one roof.",
      ctaBook: "Book a Service",
      ctaDiscover: "Discover Electric Vehicles",
      ctaWhatsapp: "WhatsApp Us",
      specialistsLabel: "EV & Luxury Specialists",
      hubTitle: "High-Voltage EV Diagnostic Bay",
      hubSubtitle: "OEM Software · Battery SoH · Thermal Calibration",
      hvReady: "HV 800V Ready",
      diagnosticsLive: "Live Telemetry",
      stats: [
        { value: "15+", label: "Years Experience" },
        { value: "EV & Hybrid", label: "EV & Hybrid Specialists" },
        { value: "24/7", label: "Emergency Support" },
        { value: "Academy", label: "Certified Engineers Training" },
      ],
    },
    services: {
      eyebrow: "Complete Automotive & EV Solutions",
      title: "Our Core Services",
      subtitle:
        "From high-voltage battery servicing and OEM coding to luxury mechanical care, paint booth restoration, and engineer certification.",
      tabs: {
        all: "All",
        ev_software: "EV & Software",
        mechanical_body: "Mechanical & Body",
        care_training: "Care & Training",
      },
      bookBtn: "Book This Service",
      showingCount: "Showing",
    },
    evCatalog: {
      eyebrow: "EV Showroom & Charging Ecosystem",
      title: "Discover Electric Vehicles",
      subtitle:
        "Explore ready-to-deliver electric cars in Egypt alongside Zencar smart chargers and certified fast-charging adapters.",
      searchPlaceholder: "Search EV models, chargers, connectors (e.g. BYD, EQE, 22kw, CCS2)...",
      tabs: {
        cars: "Electric Cars for Sale in Egypt",
        chargers: "EV Chargers & Wall Boxes",
        accessories: "EV Adapters & Accessories",
      },
      inquireCarBtn: "Inquire via WhatsApp",
      orderItemBtn: "Order / Inquire on WhatsApp",
      noResults: "No items match your search query.",
      resetSearch: "Clear Search",
      availableEgypt: "Available in Egypt",
      specRange: "Range",
      specPower: "Power",
      specCable: "Cable",
      specConnector: "Connector",
      specCompatibility: "Compatibility",
    },
    booking: {
      eyebrow: "Instant Workshop Scheduling",
      title: "Book a Service",
      subtitle:
        "Reserve your bay at our 6th of October Main Center or Luxury Center and receive a live tracking code immediately.",
      fullName: "Full Name",
      fullNamePlaceholder: "e.g., Ahmed Mansour",
      phone: "Phone Number",
      phonePlaceholder: "010xxxxxxxx",
      email: "Email Address",
      emailPlaceholder: "you@example.com",
      vehicleModel: "Vehicle Model",
      vehicleModelPlaceholder: "e.g., BYD Song L, Mercedes EQE 350, BMW X5",
      vehicleColor: "Vehicle Color",
      vehicleColorPlaceholder: "e.g., Obsidian Black",
      mileage: "Mileage (KM)",
      mileagePlaceholder: "e.g., 25000",
      branch: "Select Branch",
      serviceType: "Service Type",
      preferredDate: "Preferred Date",
      description: "Service Description",
      descriptionPlaceholder:
        "Tell us about any symptoms, warning lights, software requests, or maintenance notes...",
      submitBtn: "Confirm Service Booking",
      quickContactTitle: "Quick Contact",
      whyTitle: "Why Choose Rally Motors",
      whyPoints: [
        "Dedicated EV high-voltage bays & OEM diagnostic tools",
        "Certified engineers trained in Chinese & European EVs",
        "Transparent digital tracking from check-in to pickup",
        "Genuine parts, Shell oils, and documented warranty care",
      ],
      emergencyTitle: "24/7 Emergency Service",
      emergencyBadge: "RAPID RESPONSE",
      emergencyDesc:
        "Stranded with a dead 12V/EV battery or sudden breakdown in Greater Cairo or 6th of October? Our emergency recovery team is on standby around the clock.",
      emergencyCall: "Call Emergency Line",
      modalTitle: "Booking Confirmed!",
      modalSubtitle:
        "Your vehicle service request has been registered in our workshop system. Save your tracking code below.",
      modalCodeLabel: "Your Live Tracking Code",
      modalTrackBtn: "Track Now",
      modalCloseBtn: "Close",
    },
    tracker: {
      eyebrow: "Real-Time Workshop Transparency",
      title: "Live Car Status Tracker",
      subtitle:
        "Enter your Rally Motors tracking code or tap a demo code below to inspect your vehicle's live workshop stage.",
      inputPlaceholder: "Enter tracking code (e.g., RMG-104)",
      searchBtn: "Track Status",
      quickChipsLabel: "Quick Test & Recent Codes:",
      notFoundTitle: "Tracking Code Not Found",
      notFoundDesc:
        "Please double-check your code (e.g., RMG-104 or RMG-109) or submit a new booking above.",
      vehicleLabel: "Vehicle",
      serviceLabel: "Service",
      branchLabel: "Branch",
      customerLabel: "Owner",
      dateLabel: "Scheduled Date",
      currentStageLabel: "Current Stage",
      liveSyncBadge: "Live Workshop Sync",
    },
    admin: {
      eyebrow: "Workshop Operations Console",
      title: "Admin Operations Dashboard",
      subtitle:
        "Monitor active bays, track EV catalog inquiries, and advance vehicle service stages in real time — synced instantly with the Customer Tracker.",
      backToCustomer: "Back to Customer View",
      kpiActiveWorkshop: "Active Cars in Workshop",
      kpiPendingRequests: "Pending Service Requests",
      kpiEvServices: "EV Services Count",
      kpiEvInquiries: "EV Catalog Inquiries",
      tableTitle: "Live Workshop Queue",
      searchPlaceholder: "Filter by code, customer, or vehicle...",
      colCode: "Code",
      colCustomer: "Customer",
      colVehicle: "Vehicle",
      colService: "Service",
      colBranch: "Branch",
      colStatus: "Current Stage",
      colAction: "Workshop Action",
      advanceBtn: "Advance Status",
      completedLabel: "Ready for Pickup",
      resetDemoBtn: "Reset to Stage 1",
      noBookings: "No matching bookings found.",
    },
    contact: {
      eyebrow: "Direct Support & Showroom Desk",
      title: "Contact Us",
      subtitle:
        "Reach our 6th of October EV & Maintenance advisors by phone, WhatsApp, or email for fast assistance.",
      callTitle: "Call Now",
      callDesc: "Speak directly with our service reception & 24/7 emergency desk.",
      callBtn: "Call 01050000343",
      waTitle: "Message Us on WhatsApp",
      waDesc: "Send your car model and request for instant quotes & EV availability.",
      waBtn: "Chat on WhatsApp",
      emailTitle: "Email Service Desk",
      emailDesc: "For corporate fleet inquiries, warranty documentation, and training.",
      emailBtn: "service@rallymotorsgroup.com",
      locationTitle: "6th of October City, Giza, Egypt",
      locationDesc: "Main Maintenance & EV Hub + Luxury Center",
      hoursLabel: "Workshop Hours",
      hoursValue: "Sat – Thu: 9:00 AM – 8:00 PM · 24/7 Emergency",
    },
    footer: {
      about:
        "Integrated automotive maintenance center, EV specialist hub, EV sales showroom, and certified technical training academy in 6th of October City, Egypt.",
      quickLinks: "Quick Navigation",
      contactHeading: "Direct Channels",
      rights: "All rights reserved.",
    },
    floatingWaTooltip: "Chat on WhatsApp",
  },
  ar: {
    brandName: "رالي موتورز جروب",
    tagline: "#قوتك_على_الطريق",
    locationBadge: "مدينة 6 أكتوبر، مصر",
    nav: {
      services: "خدماتنا",
      discoverEv: "اكتشف الكهربائي",
      bookService: "احجز صيانة",
      trackCar: "تتبع سيارتك",
      contactUs: "تواصل معنا",
      customerView: "واجهة العميل",
      adminDashboard: "لوحة الإدارة",
      switchToLight: "التبديل للوضع النهاري",
      switchToDark: "التبديل للوضع الليلي",
    },
    hero: {
      eyebrow: "مدينة 6 أكتوبر · مركز متخصص للسيارات الكهربائية والصيانة المتكاملة",
      headlineStart: "الريادة في ",
      headlineAccent: "السيارات الكهربائية",
      headlineEnd: " وصيانة السيارات الحديثة",
      subheadline:
        "مركز متكامل في مصر متخصص في سيارات شاومي الكهربائية، مرسيدس EQ، بي واي دي، وبي إم دبليو iX — نجمع بين صيانة الجهد العالي، صيانة السيارات الفاخرة، معرض بيع السيارات الكهربائية، وأكاديمية تدريب المهندسين تحت سقف واحد.",
      ctaBook: "احجز صيانة الآن",
      ctaDiscover: "اكتشف السيارات الكهربائية",
      ctaWhatsapp: "تواصل واتساب",
      specialistsLabel: "خبراء السيارات الكهربائية والفاخرة",
      hubTitle: "قسم تشخيص السيارات الكهربائية عالي الجهد",
      hubSubtitle: "برمجة رسمية · فحص البطارية SoH · معايرة التبريد",
      hvReady: "جاهز لجهد 800 فولت",
      diagnosticsLive: "فحص فوري مباشر",
      stats: [
        { value: "+15", label: "عاماً من الخبرة" },
        { value: "كهرباء وهايبرد", label: "خبراء السيارات الكهربائية" },
        { value: "24/7", label: "دعم وطوارئ على مدار الساعة" },
        { value: "أكاديمية", label: "تدريب معتمد للمهندسين" },
      ],
    },
    services: {
      eyebrow: "حلول متكاملة للسيارات الكهربائية والتقليدية",
      title: "خدماتنا الأساسية",
      subtitle:
        "من صيانة بطاريات الجهد العالي والتكويد والبرمجة إلى الميكانيكا والسمكرة والدهان وأكاديمية تدريب المهندسين.",
      tabs: {
        all: "الكل",
        ev_software: "الكهرباء والبرمجة",
        mechanical_body: "الميكانيكا والهيكل",
        care_training: "العناية والتدريب",
      },
      bookBtn: "احجز هذه الخدمة",
      showingCount: "عرض",
    },
    evCatalog: {
      eyebrow: "معرض السيارات الكهربائية ومنظومة الشحن",
      title: "اكتشف السيارات الكهربائية",
      subtitle:
        "تصفح أحدث السيارات الكهربائية المتاحة للبيع في مصر بالإضافة إلى شواحن Zencar الذكية ومحولات الشحن السريع.",
      searchPlaceholder: "ابحث عن موديل، شاحن، أو محول (مثل BYD، EQE، 22kw، CCS2)...",
      tabs: {
        cars: "سيارات كهربائية للبيع في مصر",
        chargers: "شواحن السيارات الكهربائية والمنزلية",
        accessories: "محولات وإكسسوارات السيارات الكهربائية",
      },
      inquireCarBtn: "استفسر عبر واتساب",
      orderItemBtn: "اطلب / استفسر عبر واتساب",
      noResults: "لا توجد نتائج مطابقة لبحثك.",
      resetSearch: "مسح البحث",
      availableEgypt: "متاح في مصر",
      specRange: "المدى",
      specPower: "القوة",
      specCable: "طول الكابل",
      specConnector: "المنفذ",
      specCompatibility: "التوافق",
    },
    booking: {
      eyebrow: "حجز فوري داخل المركز",
      title: "احجز موعد صيانة",
      subtitle:
        "احجز موعدك في المركز الرئيسي بمدينة 6 أكتوبر أو مركز السيارات الفاخرة واحصل فوراً على كود تتبع مباشر.",
      fullName: "الاسم بالكامل",
      fullNamePlaceholder: "مثال: أحمد منصور",
      phone: "رقم الهاتف",
      phonePlaceholder: "010xxxxxxxx",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      vehicleModel: "موديل السيارة",
      vehicleModelPlaceholder: "مثال: BYD Song L، Mercedes EQE 350، BMW X5",
      vehicleColor: "لون السيارة",
      vehicleColorPlaceholder: "مثال: أسود أوبسيديان",
      mileage: "عداد الكيلومترات (KM)",
      mileagePlaceholder: "مثال: 25000",
      branch: "اختر الفرع",
      serviceType: "نوع الخدمة",
      preferredDate: "التاريخ المفضل",
      description: "وصف الخدمة أو المشكلة",
      descriptionPlaceholder:
        "اذكر أي ملاحظات أو لمبات تحذير أو تحديثات سوفت وير مطلوبة...",
      submitBtn: "تأكيد حجز الصيانة",
      quickContactTitle: "تواصل سريع",
      whyTitle: "لماذا تختار رالي موتورز؟",
      whyPoints: [
        "أقسام مخصصة للجهد العالي وأجهزة فحص أصلية للسيارات الكهربائية",
        "مهندسون معتمدون في صيانة السيارات الكهربائية الصينية والأوروبية",
        "متابعة رقمية شفافة لسيارتك من لحظة الاستلام حتى التسليم",
        "قطع غيار أصلية، زيوت شل، وسجل ضمان وصيانة موثق",
      ],
      emergencyTitle: "خدمة الطوارئ 24/7",
      emergencyBadge: "استجابة فورية",
      emergencyDesc:
        "تعطلت سيارتك أو نفدت البطارية في القاهرة الكبرى أو 6 أكتوبر؟ فريق الإنقاذ والطوارئ لدينا جاهز لخدمتك على مدار الساعة.",
      emergencyCall: "اتصل بخط الطوارئ",
      modalTitle: "تم تأكيد الحجز بنجاح!",
      modalSubtitle:
        "تم تسجيل طلب الصيانة في نظام الورشة بنجاح. احتفظ بكود التتبع المباشر أدناه.",
      modalCodeLabel: "كود التتبع المباشر الخاص بك",
      modalTrackBtn: "تتبع سيارتك الآن",
      modalCloseBtn: "إغلاق",
    },
    tracker: {
      eyebrow: "شفافية فورية لمراحل الصيانة",
      title: "متتبع حالة السيارة المباشر",
      subtitle:
        "أدخل كود التتبع الخاص بك أو اضغط على أحد الأكواد التجريبية أدناه لمتابعة مرحلة سيارتك داخل المركز لحظياً.",
      inputPlaceholder: "أدخل كود التتبع (مثال: RMG-104)",
      searchBtn: "تتبع الحالة",
      quickChipsLabel: "أكواد تجريبية وأحدث الحجوزات:",
      notFoundTitle: "لم يتم العثور على الكود",
      notFoundDesc:
        "يرجى التأكد من كود التتبع (مثل RMG-104 أو RMG-109) أو إنشاء حجز جديد بالأعلى.",
      vehicleLabel: "السيارة",
      serviceLabel: "الخدمة",
      branchLabel: "الفرع",
      customerLabel: "العميل",
      dateLabel: "تاريخ الموعد",
      currentStageLabel: "المرحلة الحالية",
      liveSyncBadge: "مزامنة مباشرة مع الورشة",
    },
    admin: {
      eyebrow: "لوحة عمليات الورشة",
      title: "لوحة تحكم الإدارة والعمليات",
      subtitle:
        "تابع السيارات داخل الورشة، استفسارات المعرض الكهربائي، وقم بترقية مراحل الصيانة مباشرة مع مزامنة فورية لمتتبع العميل.",
      backToCustomer: "العودة لواجهة العميل",
      kpiActiveWorkshop: "سيارات نشطة بالورشة",
      kpiPendingRequests: "طلبات صيانة قيد الانتظار",
      kpiEvServices: "خدمات السيارات الكهربائية",
      kpiEvInquiries: "استفسارات معرض الكهرباء",
      tableTitle: "جدول عمليات الورشة المباشر",
      searchPlaceholder: "ابحث بالكود أو العميل أو السيارة...",
      colCode: "الكود",
      colCustomer: "العميل",
      colVehicle: "السيارة",
      colService: "الخدمة",
      colBranch: "الفرع",
      colStatus: "المرحلة الحالية",
      colAction: "إجراء الورشة",
      advanceBtn: "ترقية المرحلة",
      completedLabel: "جاهزة للاستلام",
      resetDemoBtn: "إعادة للمرحلة 1",
      noBookings: "لا توجد حجوزات مطابقة.",
    },
    contact: {
      eyebrow: "الدعم المباشر ومكتب المبيعات",
      title: "تواصل معنا",
      subtitle:
        "تواصل مع مستشاري الصيانة ومعرض السيارات الكهربائية في 6 أكتوبر عبر الهاتف أو واتساب أو البريد الإلكتروني.",
      callTitle: "اتصل الآن",
      callDesc: "تحدث مباشرة مع مكتب الاستقبال وخدمة الطوارئ 24/7.",
      callBtn: "اتصل 01050000343",
      waTitle: "راسلنا على واتساب",
      waDesc: "أرسل موديل سيارتك وطلبك للحصول على تسعير سريع وتوافر السيارات.",
      waBtn: "محادثة واتساب",
      emailTitle: "البريد الإلكتروني",
      emailDesc: "لطلبات الشركات، مستندات الضمان، وبرامج تدريب المهندسين.",
      emailBtn: "service@rallymotorsgroup.com",
      locationTitle: "مدينة 6 أكتوبر، الجيزة، مصر",
      locationDesc: "المركز الرئيسي للصيانة والسيارات الكهربائية + مركز السيارات الفاخرة",
      hoursLabel: "مواعيد العمل",
      hoursValue: "السبت – الخميس: 9:00 ص – 8:00 م · طوارئ 24/7",
    },
    footer: {
      about:
        "مركز متكامل لصيانة السيارات، مركز متخصص للسيارات الكهربائية، معرض بيع السيارات الكهربائية، وأكاديمية تدريب هندسي معتمدة في مدينة 6 أكتوبر، مصر.",
      quickLinks: "روابط سريعة",
      contactHeading: "قنوات التواصل",
      rights: "جميع الحقوق محفوظة.",
    },
    floatingWaTooltip: "تواصل عبر واتساب",
  },
};
