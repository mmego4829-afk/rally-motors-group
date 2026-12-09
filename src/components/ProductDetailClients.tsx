"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Gauge,
  Zap,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShoppingCart,
  Plus,
  Minus,
  Package,
  Truck,
  Users,
  Timer,
  Cpu,
  CalendarCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  buildWhatsAppInquiryUrl,
  CONTACT_INFO,
  EV_ACCESSORIES,
  EV_CARS,
  EV_CHARGERS,
} from "@/data/content";
import { EVAccessory, EVCar, EVCharger } from "@/types";

/* -------------------------------------------------------------------------- */
/* 1. ELECTRIC CAR DETAIL PAGE CLIENT (Contact-Only Inquiry)                  */
/* -------------------------------------------------------------------------- */
export function CarDetailClient({ car }: { car: EVCar }) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const waMessage = isAr
    ? `مرحباً رالي موتورز جروب، أرغب في الاستفسار ومعاينة السيارة الكهربائية: ${car.name}`
    : `Hello Rally Motors Group, I would like to inquire about pricing & availability for the ${car.name}.`;

  const relatedCars = EV_CARS.filter((c) => c.id !== car.id).slice(0, 3);

  const specRows = [
    { icon: BatteryCharging, label: isAr ? "المدى الكهربائي" : "Driving Range", value: car.range },
    { icon: Gauge, label: isAr ? "القوة الحصانية" : "Power Output", value: car.power },
    { icon: Zap, label: isAr ? "سعة البطارية" : "Battery Pack", value: car.battery },
    { icon: Timer, label: isAr ? "التسارع" : "Acceleration", value: car.acceleration },
    { icon: Cpu, label: isAr ? "سرعة الشحن السريع" : "Fast Charging", value: car.chargingSpeed },
    { icon: ShieldCheck, label: isAr ? "نظام الدفع" : "Drivetrain", value: car.drivetrain },
    { icon: Users, label: isAr ? "المقصورة والمقاعد" : "Seating & Cabin", value: car.seating },
  ];

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Back Link */}
        <Link
          href="/electric-cars"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5E9] transition-colors"
        >
          <BackArrow className="h-4 w-4" />
          <span>
            {isAr
              ? "العودة لمعرض السيارات الكهربائية"
              : "Back to Electric Cars Showroom"}
          </span>
        </Link>

        {/* Main 2-Column Hero */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Studio Image */}
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B0F19] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <img
                src={car.image}
                alt={car.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-1 text-xs font-extrabold text-white">
                  {car.brand} · {car.year}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isAr ? "متوفرة في مصر" : "Available in Egypt"}
                </span>
              </div>
            </div>
          </div>

          {/* Info & Direct Contact CTAs */}
          <div className="lg:col-span-5 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0EA5E9]">
                {car.bodyStyle[lang]}
              </div>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                {car.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {car.description[lang]}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                {isAr ? "أبرز المميزات" : "Key Highlights"}
              </div>
              {car.highlights.map((h) => (
                <div
                  key={h.en}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                  <span>{h[lang]}</span>
                </div>
              ))}
            </div>

            {/* Contact-Only Sales Notice & CTAs */}
            <div className="rounded-2xl border border-[#0EA5E9]/30 bg-[#0EA5E9]/5 p-4 text-xs text-[#475569] dark:text-[#CBD5E1]">
              {isAr
                ? "للاستعلام عن السعر اليومي، الفئات والألوان المتاحة، أو حجز معاينة في المعرض — تواصل مباشرة مع مستشار مبيعات السيارات الكهربائية."
                : "Contact our EV sales advisors directly for live Egyptian pricing, available trims & colors, or to schedule a private showroom viewing."}
            </div>

            <div className="space-y-2.5">
              <a
                href={buildWhatsAppInquiryUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/25 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {isAr ? "استفسر عبر واتساب الآن" : "Inquire via WhatsApp"}
                </span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-4 py-3 text-xs font-extrabold text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{CONTACT_INFO.phone}</span>
                </a>
                <Link
                  href="/book-service?service=pre-sale-inspection-service"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#0EA5E9] hover:text-[#0EA5E9] px-4 py-3 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{isAr ? "احجز فحص" : "Book Inspection"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full Technical Specifications Grid */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] mb-6">
            {isAr ? "المواصفات الفنية الكاملة" : "Full Technical Specifications"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specRows.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#64748B]">
                    <Icon className="h-4 w-4 text-[#0EA5E9]" />
                    <span>{row.label}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    {row.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Related Electric Cars */}
        <div className="space-y-5">
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
            {isAr ? "سيارات كهربائية أخرى قد تهمك" : "More Electric Vehicles"}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCars.map((rel) => (
              <Link
                key={rel.id}
                href={`/electric-cars/${rel.id}`}
                className="group overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] hover:border-[#0EA5E9] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0B0F19]">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-[#0EA5E9]">
                    {rel.brand} · {rel.range}
                  </div>
                  <div className="mt-1 text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9]">
                    {rel.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. EV CHARGER DETAIL PAGE CLIENT (Online Ordering Enabled)                 */
/* -------------------------------------------------------------------------- */
export function ChargerDetailClient({ charger }: { charger: EVCharger }) {
  const { lang, addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const isAr = lang === "ar";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const waMessage = isAr
    ? `مرحباً رالي موتورز جروب، لدي استفسار عن الشاحن: ${charger.name}`
    : `Hello Rally Motors Group, I have a question about the ${charger.name}.`;

  const related = EV_CHARGERS.filter((c) => c.id !== charger.id).slice(0, 3);

  const handleOrder = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(
        {
          id: charger.id,
          name: charger.name,
          priceEgp: charger.priceEgp,
          category: "charger",
          specLabel: `${charger.power} · ${charger.connector} · ${charger.cableLength}`,
        },
        i === qty - 1
      );
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          href="/ev-chargers"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5E9]"
        >
          <BackArrow className="h-4 w-4" />
          <span>
            {isAr ? "العودة لشواحن السيارات الكهربائية" : "Back to EV Chargers"}
          </span>
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Studio Product Photo */}
          <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B0F19] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <img
                src={charger.image}
                alt={charger.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                <span className="rounded-full bg-[#0EA5E9] px-3.5 py-1 text-xs font-extrabold text-white">
                  {charger.power}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isAr ? "متوفر الآن" : "In Stock"}
                </span>
              </div>
            </div>
          </div>

          {/* Product Details & Online Checkout */}
          <div className="lg:col-span-6 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0EA5E9]">
                {charger.type[lang]}
              </div>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                {charger.name}
              </h1>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-[#0EA5E9]">
                  {charger.priceEgp.toLocaleString("en-US")}
                </span>
                <span className="text-sm font-bold text-[#64748B]">
                  {isAr ? "جنيه مصري" : "EGP"}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {charger.description[lang]}
              </p>
            </div>

            {/* Spec Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] p-3">
                <div className="text-[10px] font-bold uppercase text-[#64748B]">
                  {isAr ? "المنفذ" : "Connector"}
                </div>
                <div className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                  {charger.connector}
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] p-3">
                <div className="text-[10px] font-bold uppercase text-[#64748B]">
                  {isAr ? "طول الكابل" : "Cable Length"}
                </div>
                <div className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                  {charger.cableLength}
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B0F19] border border-[#E2E8F0] dark:border-[#1E293B] p-3 col-span-2 sm:col-span-1">
                <div className="text-[10px] font-bold uppercase text-[#64748B]">
                  {isAr ? "التيار" : "Phase"}
                </div>
                <div className="text-xs font-extrabold text-[#0F172A] dark:text-white mt-0.5">
                  {charger.phase[lang]}
                </div>
              </div>
            </div>

            {/* Quantity + Order Online */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex items-center justify-between sm:justify-center gap-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-6 text-center text-sm font-extrabold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleOrder}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>
                  {isAr ? "اطلب الآن / أضف للسلة" : "Add to Cart & Order"}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#0EA5E9]" />
                {isAr ? "توصيل لجميع المحافظات أو استلام من المركز" : "Egypt Delivery or Center Pickup"}
              </span>
              <a
                href={buildWhatsAppInquiryUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-emerald-500 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? "اسأل خبير عبر واتساب" : "Ask Specialist on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Features + Box Contents */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "المميزات والحماية" : "Key Features & Safety"}
            </h2>
            <div className="text-xs font-bold text-[#0EA5E9]">
              {charger.protection} · {charger.warranty[lang]}
            </div>
            <ul className="space-y-2.5">
              {charger.features.map((f) => (
                <li
                  key={f.en}
                  className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                  <span>{f[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-[#0EA5E9]" />
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {isAr ? "محتويات العلبة" : "What's in the Box"}
              </h2>
            </div>
            <ul className="space-y-2.5">
              {charger.boxContents.map((b) => (
                <li
                  key={b.en}
                  className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>{b[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Chargers */}
        <div className="space-y-5">
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
            {isAr ? "شواحن أخرى" : "More EV Chargers"}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/ev-chargers/${rel.id}`}
                className="group overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] hover:border-[#0EA5E9] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0B0F19]">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-[#0EA5E9]">
                    {rel.power} · {rel.priceEgp.toLocaleString("en-US")}{" "}
                    {isAr ? "ج.م" : "EGP"}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9]">
                    {rel.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. EV ACCESSORY DETAIL PAGE CLIENT (Online Ordering Enabled)               */
/* -------------------------------------------------------------------------- */
export function AccessoryDetailClient({ item }: { item: EVAccessory }) {
  const { lang, addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const isAr = lang === "ar";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const waMessage = isAr
    ? `مرحباً رالي موتورز جروب، لدي استفسار عن: ${item.name}`
    : `Hello Rally Motors Group, I have a question about the ${item.name}.`;

  const related = EV_ACCESSORIES.filter((a) => a.id !== item.id);

  const handleOrder = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(
        {
          id: item.id,
          name: item.name,
          priceEgp: item.priceEgp,
          category: "accessory",
          specLabel: item.highlight,
        },
        i === qty - 1
      );
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          href="/ev-accessories"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5E9]"
        >
          <BackArrow className="h-4 w-4" />
          <span>
            {isAr
              ? "العودة للمحولات والإكسسوارات"
              : "Back to EV Adapters & Accessories"}
          </span>
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Studio Product Photo */}
          <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B0F19] shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                <span className="rounded-full bg-[#0EA5E9] px-3.5 py-1 text-xs font-extrabold text-white">
                  {item.highlight}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isAr ? "متوفر الآن" : "In Stock"}
                </span>
              </div>
            </div>
          </div>

          {/* Info & Order */}
          <div className="lg:col-span-6 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0EA5E9]">
                {item.category[lang]}
              </div>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
                {item.name}
              </h1>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-[#0EA5E9]">
                  {item.priceEgp.toLocaleString("en-US")}
                </span>
                <span className="text-sm font-bold text-[#64748B]">
                  {isAr ? "جنيه مصري" : "EGP"}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {item.description[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-[#0EA5E9]/30 bg-[#0EA5E9]/5 p-4">
              <div className="text-[11px] font-bold uppercase text-[#0EA5E9]">
                {isAr ? "التوافق" : "Compatibility"}
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-[#0F172A] dark:text-white">
                {item.compatibility[lang]}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#64748B]">
                {item.warranty[lang]}
              </div>
            </div>

            {/* Quantity + Order Online */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex items-center justify-between sm:justify-center gap-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-6 text-center text-sm font-extrabold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="text-[#64748B] hover:text-[#0EA5E9] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleOrder}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>
                  {isAr ? "اطلب الآن / أضف للسلة" : "Add to Cart & Order"}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#0EA5E9]" />
                {isAr ? "توصيل سريع أو استلام من 6 أكتوبر" : "Fast Delivery or 6th October Pickup"}
              </span>
              <a
                href={buildWhatsAppInquiryUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-emerald-500 hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? "استفسار واتساب" : "Ask on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Features & Box Contents */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "المميزات التقنية" : "Technical Highlights"}
            </h2>
            <ul className="space-y-2.5">
              {item.features.map((f) => (
                <li
                  key={f.en}
                  className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                  <span>{f[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-[#0EA5E9]" />
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {isAr ? "محتويات العلبة" : "What's in the Box"}
              </h2>
            </div>
            <ul className="space-y-2.5">
              {item.boxContents.map((b) => (
                <li
                  key={b.en}
                  className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>{b[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Accessories */}
        {related.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "منتجات مشابهة" : "More EV Adapters & Accessories"}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/ev-accessories/${rel.id}`}
                  className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-4 hover:border-[#0EA5E9] transition-all"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="h-24 w-36 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#0EA5E9]">
                      {rel.priceEgp.toLocaleString("en-US")}{" "}
                      {isAr ? "ج.م" : "EGP"}
                    </div>
                    <div className="mt-1 text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9]">
                      {rel.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
