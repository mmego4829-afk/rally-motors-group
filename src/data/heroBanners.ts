import { LocalizedText } from "@/types";

export interface HeroBanner {
  id: string;
  image: string;
  badge: LocalizedText;
  tag: LocalizedText;
  accent: "red" | "cyan" | "emerald";
  title: LocalizedText;
  subtitle: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
}

/**
 * Add, remove, or reorder promotional Hero Banners here.
 * Drop any new banner image into `public/images/banners/` and reference `/images/banners/your-file.jpg`.
 */
export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "shell-oils-offer",
    image: "/images/services/mechanical-workshop.jpg",
    badge: { en: "HOT OFFER", ar: "عرض خاص" },
    tag: { en: "Free Multi-Point Check", ar: "فحص أمان مجاني" },
    accent: "red",
    title: {
      en: "Shell Helix Oils Special Offer",
      ar: "عرض زيوت شل هيلكس الحصري",
    },
    subtitle: {
      en: "Authentic Shell Helix synthetic oil change + complimentary 40-point safety & diagnostic check at 6th of October & New Cairo.",
      ar: "تغيير زيت شل هيلكس التخليقي الأصلي مع فحص أمان وتشخيص 40 نقطة مجاناً في فروع 6 أكتوبر والقاهرة الجديدة.",
    },
    ctaLabel: { en: "Claim Shell Offer", ar: "احجز العرض الآن" },
    ctaHref: "/book-service?service=shell-oils-offer",
  },
  {
    id: "ev-summer-battery-check",
    image: "/images/services/ev-maintenance.jpg",
    badge: { en: "EV SPECIAL", ar: "عرض السيارات الكهربائية" },
    tag: { en: "Battery SoH + Software", ar: "فحص بطارية + سوفت وير" },
    accent: "cyan",
    title: {
      en: "Complete EV Battery Health & Firmware Check",
      ar: "باقة فحص بطارية الكهرباء وتحديث السوفت وير",
    },
    subtitle: {
      en: "Cell-level SoH report, thermal coolant inspection, and OEM software update for BYD, Mercedes EQ, Xiaomi EV, and BMW iX.",
      ar: "تقرير كفاءة الخلايا SoH، فحص التبريد الحراري، وتحديث السوفت وير لسيارات BYD ومرسيدس EQ وشاومي وBMW iX.",
    },
    ctaLabel: { en: "Book EV Checkup", ar: "احجز فحص الكهرباء" },
    ctaHref: "/book-service?service=ev-battery-maintenance",
  },
  {
    id: "zencar-chargers-promo",
    image: "/images/products/zencar-wallbox.jpg",
    badge: { en: "ONLINE STORE", ar: "المتجر الإلكتروني" },
    tag: { en: "1 Year Official Warranty", ar: "ضمان رسمي سنة" },
    accent: "emerald",
    title: {
      en: "Zencar Smart EV Chargers & 400A DC Adapters",
      ar: "شواحن Zencar الذكية ومحولات الشحن السريع 400A",
    },
    subtitle: {
      en: "Order 7kW, 11kW & 22kW portable chargers (GB/T & Type 2) online with fast delivery across Egypt or center pickup.",
      ar: "اطلب شواحن 7 و11 و22 كيلووات أونلاين مع توصيل سريع لجميع المحافظات أو الاستلام من المركز.",
    },
    ctaLabel: { en: "Shop EV Chargers", ar: "تسوق الشواحن الآن" },
    ctaHref: "/ev-chargers",
  },
  {
    id: "new-2025-ev-arrivals",
    image: "/images/cars/byd-sealion-7.jpg",
    badge: { en: "2025 ARRIVALS", ar: "وصول موديلات 2025" },
    tag: { en: "Ready in Egypt", ar: "جاهزة للاستلام في مصر" },
    accent: "cyan",
    title: {
      en: "BYD Sealion 7, Song L & Mercedes EQE 2024/2025",
      ar: "أحدث سيارات BYD و Mercedes EQ المتوفرة في مصر",
    },
    subtitle: {
      en: "Explore our ready-to-deliver electric vehicles backed by Rally Motors EV warranty & after-sales support.",
      ar: "تصفح أحدث السيارات الكهربائية الجاهزة للاستلام بضمان وخدمة ما بعد البيع من رالي موتورز جروب.",
    },
    ctaLabel: { en: "Explore EV Showroom", ar: "تصفح المعرض الكهربائي" },
    ctaHref: "/electric-cars",
  },
];
