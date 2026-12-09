"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  ShieldCheck,
  BatteryCharging,
  FileCheck2,
  Cpu,
  Star,
  Quote,
  MapPin,
  Navigation,
  Calendar,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Zap,
  Award,
  Wrench,
  Paintbrush,
  Mail,
  BookOpen,
  Clock,
} from "lucide-react";
import { Language } from "@/types";
import { BLOG_POSTS } from "@/data/blog";

interface SectionProps {
  lang: Language;
}

/* -------------------------------------------------------------------------- */
/* 1. TRUSTED BRANDS & TECH PARTNERS STRIP (Bonus Section)                    */
/* -------------------------------------------------------------------------- */
const BRAND_MARQUEE = [
  "Xiaomi EV",
  "Mercedes-Benz EQ",
  "BYD",
  "BMW i",
  "Volkswagen ID",
  "Audi e-tron",
  "Shell Helix",
  "Zencar",
];

export function BrandsPartnersStrip({ lang }: SectionProps) {
  const isAr = lang === "ar";
  return (
    <section className="py-8 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0B0F19]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8] shrink-0">
            {isAr
              ? "نخدم نخبة العلامات الكهربائية والفاخرة"
              : "Specialists Across Flagship EV & Luxury Brands"}
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            {BRAND_MARQUEE.map((brand) => (
              <span
                key={brand}
                className="rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#131A2A] px-3 py-1.5 text-xs font-extrabold text-[#334155] dark:text-[#CBD5E1]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. UNLOCK YOUR CAR'S FUTURE VALUE SECTION (Interactive & Standout)         */
/* -------------------------------------------------------------------------- */
export function UnlockFutureValueSection({ lang }: SectionProps) {
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;
  const [vehicleType, setVehicleType] = useState<"ev" | "gasoline">("ev");

  const pillars = [
    {
      icon: FileCheck2,
      boost: "+12%",
      title: isAr ? "سجل صيانة رقمي موثق" : "Verified Digital Service History",
      desc: isAr
        ? "كل صيانة وقطعة غيار أصلية مسجلة باسم سيارتك لتقديم دليل ثقة فوري لأي مشتري مستقبلي."
        : "Every scheduled visit and genuine part logged digitally to prove meticulous ownership.",
    },
    {
      icon: BatteryCharging,
      boost: "+15%",
      title: isAr
        ? "شهادة كفاءة بطارية الكهرباء (SoH)"
        : "Certified EV Battery Health (SoH)",
      desc: isAr
        ? "تقرير فني معتمد لحالة خلايا البطارية ونظام التبريد يضاعف ثقة السوق في سيارتك الكهربائية."
        : "Cell-level diagnostics & thermal report certifying your EV battery's real longevity.",
    },
    {
      icon: Cpu,
      boost: "OEM",
      title: isAr ? "تحديثات المصنع والبرمجة الأصلية" : "OEM Software & Genuine Parts",
      desc: isAr
        ? "الحفاظ على أحدث إصدارات السوفت وير وقطع الغيار الأصلية يحمي الضمان ويمنع الأعطال المكلفة."
        : "Up-to-date ECU firmware and genuine components protect warranty & resale demand.",
    },
    {
      icon: ShieldCheck,
      boost: "120-Pt",
      title: isAr ? "فحص شامل معتمد قبل البيع" : "120-Point Pre-Sale Certification",
      desc: isAr
        ? "تقرير شامل من الصدام للصدام يسرّع عملية البيع ويضمن لك أعلى سعر في السوق المصري."
        : "Bumper-to-bumper certification report so you sell faster at top Egyptian market value.",
    },
  ];

  const metrics =
    vehicleType === "ev"
      ? {
          score: "94%",
          boost: "+18%",
          metric1Label: isAr ? "صحة البطارية SoH" : "Battery SoH Certified",
          metric1Val: "98.2%",
          metric2Label: isAr ? "حالة السوفت وير" : "OEM Firmware",
          metric2Val: "Up to Date",
          metric3Label: isAr ? "مؤشر إعادة البيع" : "Resale Demand",
          metric3Val: isAr ? "ممتاز" : "Top Tier",
        }
      : {
          score: "91%",
          boost: "+14%",
          metric1Label: isAr ? "كفاءة المحرك والفتيس" : "Powertrain Health",
          metric1Val: "96.5%",
          metric2Label: isAr ? "زيوت شل وقطع أصلية" : "Shell & OEM Parts",
          metric2Val: "100% Verified",
          metric3Label: isAr ? "مؤشر إعادة البيع" : "Resale Demand",
          metric3Val: isAr ? "مرتفع جداً" : "High Value",
        };

  return (
    <section className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B] relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 end-10 h-96 w-96 rounded-full bg-[#0EA5E9]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 start-10 h-96 w-96 rounded-full bg-[#EF4444]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>
                {isAr
                  ? "استثمار ذكي في قيمة سيارتك"
                  : "Smart Asset & Resale Value Protection"}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
              {isAr ? (
                <>
                  أطلق{" "}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#EF4444] bg-clip-text text-transparent">
                    القيمة المستقبلية
                  </span>{" "}
                  لسيارتك
                </>
              ) : (
                <>
                  Unlock Your Car&apos;s{" "}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#EF4444] bg-clip-text text-transparent">
                    Future Value
                  </span>
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "الصيانة الصحيحة ليست مجرد إصلاح — بل هي استثمار يحفظ سعر سيارتك عند إعادة البيع. مع تقارير رالي موتورز الموثقة وفحص بطاريات الكهرباء المعتمد، تحافظ سيارتك على أعلى قيمة سوقية في مصر."
                : "Precision maintenance isn't just upkeep — it's asset protection. With Rally Motors Group's documented service history, OEM updates, and certified EV battery reports, your car commands top resale value."}
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-4 shadow-sm hover:border-[#0EA5E9]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400">
                        {p.boost}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Value Retention Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#1E293B] bg-gradient-to-br from-[#0B0F19] via-[#131A2A] to-[#082F49] p-6 sm:p-8 text-white shadow-2xl shadow-[#0EA5E9]/15 tech-grid-bg space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                    RMG VALUE INDEX
                  </div>
                  <div className="text-lg font-extrabold">
                    {isAr
                      ? "مؤشر الحفاظ على القيمة"
                      : "Resale Value Retention"}
                  </div>
                </div>

                {/* Interactive EV / Gasoline Switcher */}
                <div className="flex rounded-xl bg-white/10 p-1">
                  <button
                    type="button"
                    onClick={() => setVehicleType("ev")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      vehicleType === "ev"
                        ? "bg-[#0EA5E9] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {isAr ? "كهربائي EV" : "Electric"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVehicleType("gasoline")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      vehicleType === "gasoline"
                        ? "bg-[#EF4444] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {isAr ? "بنزين" : "Gasoline"}
                  </button>
                </div>
              </div>

              {/* Big Score Ring Display */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-300">
                    {isAr ? "معدل الحفاظ على القيمة" : "Projected Value Retained"}
                  </div>
                  <div className="mt-1 text-5xl font-extrabold tracking-tight text-white">
                    {metrics.score}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    <TrendingUp className="h-3 w-3" />
                    <span>
                      {metrics.boost}{" "}
                      {isAr ? "أعلى من متوسط السوق" : "vs. unverified history"}
                    </span>
                  </div>
                </div>

                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#0EA5E9] bg-[#0EA5E9]/15 shadow-lg shadow-[#0EA5E9]/30">
                  <Award className="h-9 w-9 text-[#38BDF8]" />
                </div>
              </div>

              {/* 3 Mini Telemetry Metrics */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                  <div className="text-xs font-extrabold text-[#38BDF8]">
                    {metrics.metric1Val}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-300">
                    {metrics.metric1Label}
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                  <div className="text-xs font-extrabold text-emerald-400">
                    {metrics.metric2Val}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-300">
                    {metrics.metric2Label}
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                  <div className="text-xs font-extrabold text-[#FCA5A5]">
                    {metrics.metric3Val}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-300">
                    {metrics.metric3Label}
                  </div>
                </div>
              </div>

              <Link
                href="/book-service?service=pre-sale-inspection-service"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/30 transition-all"
              >
                <span>
                  {isAr
                    ? "احجز شهادة الفحص وحماية القيمة الآن"
                    : "Book Value & Inspection Certification"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. OUR JOURNEY ACROSS THE CITY SECTION (2011 - 2025 + Locations)           */
/* -------------------------------------------------------------------------- */
interface BranchMilestone {
  id: string;
  year: string;
  city: "october" | "new-cairo";
  category: "gasoline" | "ev" | "body";
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  address: { en: string; ar: string };
  mapsUrl: string;
}

const JOURNEY_BRANCHES: BranchMilestone[] = [
  {
    id: "gasoline-october",
    year: "2011",
    city: "october",
    category: "gasoline",
    title: {
      en: "Gasoline Center - 6th October",
      ar: "مركز سيارات البنزين - 6 أكتوبر",
    },
    description: {
      en: "Our primary location is the go-to destination for gasoline car owners, offering all maintenance and repair services.",
      ar: "فرعنا الرئيسي والوجهة الأولى لمالكي سيارات البنزين، يقدم جميع خدمات الصيانة والإصلاح المتكاملة.",
    },
    address: {
      en: "Central Axis, Industrial Zone, 6th of October City, Giza",
      ar: "المحور المركزي، المنطقة الصناعية، مدينة 6 أكتوبر، الجيزة",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rally+Motors+Group+6th+of+October+City+Giza+Egypt",
  },
  {
    id: "ev-october",
    year: "2018",
    city: "october",
    category: "ev",
    title: {
      en: "EV Center - 6th October",
      ar: "مركز السيارات الكهربائية - 6 أكتوبر",
    },
    description: {
      en: "The main branch specializing in electric vehicles, offering a full range of services including periodic checks and battery maintenance.",
      ar: "الفرع الرئيسي المتخصص في السيارات الكهربائية، يقدم مجموعة كاملة من الخدمات تشمل الفحص الدوري وصيانة البطاريات.",
    },
    address: {
      en: "EV Specialist Hub, 6th of October City, Giza",
      ar: "المركز المتخصص للسيارات الكهربائية، مدينة 6 أكتوبر، الجيزة",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rally+Motors+Group+EV+Center+6th+of+October+Egypt",
  },
  {
    id: "body-paint-october",
    year: "2020",
    city: "october",
    category: "body",
    title: {
      en: "Body & Paint Center - 6th October",
      ar: "مركز السمكرة والدهان - 6 أكتوبر",
    },
    description: {
      en: "Our bodywork branch is equipped with our own paint booth and the latest chassis alignment technology for integrated repairs.",
      ar: "فرع السمكرة والدهان مجهز بفرن دهان خاص وأحدث تقنيات استعدال الشاسيه للإصلاحات المتكاملة.",
    },
    address: {
      en: "4th Industrial Zone, Body & Paint Complex, 6th of October City",
      ar: "المنطقة الصناعية الرابعة، مجمع السمكرة والدهان، مدينة 6 أكتوبر",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=4th+Industrial+Zone+6th+of+October+City+Egypt",
  },
  {
    id: "gasoline-new-cairo",
    year: "2025",
    city: "new-cairo",
    category: "gasoline",
    title: {
      en: "Gasoline Center - New Cairo",
      ar: "مركز سيارات البنزين - القاهرة الجديدة",
    },
    description: {
      en: "An integrated center for gasoline vehicle services, providing all maintenance and repairs with original spare parts.",
      ar: "مركز متكامل لخدمات سيارات البنزين، يوفر جميع أعمال الصيانة والإصلاح بقطع الغيار الأصلية.",
    },
    address: {
      en: "5th Settlement, Katameya Service Axis, New Cairo, Cairo",
      ar: "التجمع الخامس، محور خدمات القطامية، القاهرة الجديدة، القاهرة",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rally+Motors+Group+New+Cairo+5th+Settlement+Egypt",
  },
  {
    id: "ev-new-cairo",
    year: "2025",
    city: "new-cairo",
    category: "ev",
    title: {
      en: "EV Center - New Cairo",
      ar: "مركز السيارات الكهربائية - القاهرة الجديدة",
    },
    description: {
      en: "A specialized center for electric vehicle services, offering all maintenance and inspections with original spare parts.",
      ar: "مركز متخصص لخدمات السيارات الكهربائية، يقدم جميع أعمال الصيانة والفحوصات بقطع الغيار الأصلية.",
    },
    address: {
      en: "5th Settlement, New Cairo EV Hub, Cairo",
      ar: "التجمع الخامس، مركز السيارات الكهربائية، القاهرة الجديدة",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=EV+Center+5th+Settlement+New+Cairo+Egypt",
  },
];

export function JourneyAcrossCitySection({ lang }: SectionProps) {
  const isAr = lang === "ar";
  const [cityFilter, setCityFilter] = useState<"all" | "october" | "new-cairo">(
    "all"
  );

  const visibleBranches =
    cityFilter === "all"
      ? JOURNEY_BRANCHES
      : JOURNEY_BRANCHES.filter((b) => b.city === cityFilter);

  const getCategoryIcon = (cat: BranchMilestone["category"]) => {
    if (cat === "ev") return Zap;
    if (cat === "body") return Paintbrush;
    return Wrench;
  };

  return (
    <section
      id="journey"
      className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white/45 dark:bg-[#0D1322]/55 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + City Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0EA5E9]">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {isAr ? "من 2011 إلى 2025 · 5 مراكز متخصصة" : "2011 – 2025 · 5 Specialized Centers"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "رحلتنا عبر المدينة" : "Our Journey Across the City"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "توسع مستمر من مدينة 6 أكتوبر إلى القاهرة الجديدة لنكون أقرب إليك بأحدث تقنيات صيانة البنزين والكهرباء والسمكرة والدهان."
                : "Expanding from 6th of October to New Cairo with dedicated centers for gasoline maintenance, EV engineering, and factory-grade body & paint."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all" as const, label: isAr ? "جميع الفروع (5)" : "All Branches (5)" },
              { id: "october" as const, label: isAr ? "6 أكتوبر (3)" : "6th of October (3)" },
              { id: "new-cairo" as const, label: isAr ? "القاهرة الجديدة (2)" : "New Cairo (2)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCityFilter(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  cityFilter === tab.id
                    ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                    : "border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] text-[#475569] dark:text-[#94A3B8] hover:border-[#0EA5E9]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBranches.map((branch) => {
            const Icon = getCategoryIcon(branch.category);
            const isEv = branch.category === "ev";
            const isNew = branch.year === "2025";

            return (
              <div
                key={branch.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:shadow-xl hover:shadow-[#0EA5E9]/10 hover:border-[#0EA5E9]/60 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          isEv
                            ? "bg-[#0EA5E9]/15 text-[#0EA5E9]"
                            : branch.category === "body"
                            ? "bg-purple-500/15 text-purple-500"
                            : "bg-[#EF4444]/15 text-[#EF4444]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-2xl font-extrabold text-[#0F172A] dark:text-white">
                        {branch.year}
                      </span>
                    </div>

                    {isNew && (
                      <span className="rounded-full bg-[#EF4444] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        {isAr ? "توسع جديد" : "NEW 2025"}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors">
                    {branch.title[lang]}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {branch.description[lang]}
                  </p>
                </div>

                {/* Branch Location Box + Google Maps CTA */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-3">
                  <div className="flex items-start gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                    <span className="font-semibold">{branch.address[lang]}</span>
                  </div>

                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#0EA5E9] hover:text-[#0EA5E9] px-4 py-2.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    <span>{isAr ? "افتح الموقع على الخريطة" : "Open Location on Maps"}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. HEAR FROM OUR VALUED CLIENTS SECTION                                    */
/* -------------------------------------------------------------------------- */
const CLIENT_REVIEWS = [
  {
    name: { en: "Eng. Khaled El-Shenawy", ar: "م. خالد الشناوي" },
    vehicle: "BYD Sealion 7 2025",
    branch: { en: "EV Center - 6th October", ar: "مركز الكهرباء - 6 أكتوبر" },
    quote: {
      en: "The only center in Egypt where engineers truly understand high-voltage EV architecture. They ran a full battery SoH diagnostic and updated my infotainment smoothly.",
      ar: "المركز الوحيد في مصر اللي مهندسينه فاهمين صح في أنظمة الجهد العالي. عملوا فحص كامل لبطارية السيارة وتحديث السوفت وير باحترافية عالية.",
    },
  },
  {
    name: { en: "Dr. Mariam Abdelrahman", ar: "د. مريم عبد الرحمن" },
    vehicle: "Mercedes-Benz EQE 350",
    branch: { en: "EV Center - New Cairo", ar: "مركز الكهرباء - القاهرة الجديدة" },
    quote: {
      en: "Incredible transparency from drop-off to pickup. Having live tracking and original parts for my Mercedes EQE gave me complete peace of mind.",
      ar: "شفافية ممتازة من لحظة الاستلام لحد التسليم. متابعة حالة السيارة أونلاين وتوفر قطع الغيار الأصلية لمرسيدس EQE خلاني مطمنة تماماً.",
    },
  },
  {
    name: { en: "Hossam El-Din Youssef", ar: "حسام الدين يوسف" },
    vehicle: "BMW iX3",
    branch: { en: "Body & Paint Center - 6th October", ar: "مركز السمكرة والدهان - 6 أكتوبر" },
    quote: {
      en: "Their paint booth color matching is literally factory-grade. Zero trace of the bumper repair, and they even calibrated my ADAS sensors afterward.",
      ar: "مطابقة اللون في فرن الدهان بنفس جودة المصنع بالضبط. مفيش أي أثر للإصلاح، وكمان عملوا معايرة لحساسات القيادة الذكية بعدها.",
    },
  },
];

export function ValuedClientsSection({ lang }: SectionProps) {
  const isAr = lang === "ar";

  return (
    <section className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#0EA5E9]">
              {isAr ? "ثقة آلاف السائقين في مصر" : "Trusted by Thousands of Drivers"}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "آراء عملائنا الكرام" : "Hear From Our Valued Clients"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "تجارب حقيقية لمالكي السيارات الكهربائية والفاخرة عبر مراكز رالي موتورز جروب."
                : "Real feedback from EV and luxury car owners across our 6th of October and New Cairo centers."}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] px-5 py-3 shadow-sm w-fit">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-[#0F172A] dark:text-white">
                4.9 / 5.0
              </span>{" "}
              <span className="text-[#64748B] dark:text-[#94A3B8]">
                · {isAr ? "+2,400 تقييم موثق" : "2,400+ Verified Reviews"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_REVIEWS.map((review) => (
            <div
              key={review.name.en}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:border-[#0EA5E9]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#0EA5E9]/30" />
                </div>

                <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  &ldquo;{review.quote[lang]}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    {review.name[lang]}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0EA5E9]">
                    {review.vehicle}
                  </div>
                </div>
                <span className="rounded-lg bg-slate-100 dark:bg-[#1E293B] px-2.5 py-1 text-[10px] font-bold text-[#64748B] dark:text-[#94A3B8]">
                  {review.branch[lang]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. RALLY EV ACADEMY SPOTLIGHT (Bonus Section)                              */
/* -------------------------------------------------------------------------- */
export function AcademySpotlightSection({ lang }: SectionProps) {
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white/45 dark:bg-[#0D1322]/55 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
              <GraduationCap className="h-4 w-4" />
              <span>
                {isAr
                  ? "أكاديمية رالي لتدريب المهندسين"
                  : "Rally Motors Technical Training Academy"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr
                ? "بناء الجيل القادم من مهندسي السيارات الكهربائية في مصر"
                : "Shaping Egypt's Next Generation of Certified EV Engineers"}
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "برامج تدريب عملي معتمدة على سيارات كهربائية حقيقية: سلامة الجهد العالي (HV)، تشخيص بطاريات الليثيوم، البرمجة والتكويد، وأنظمة ADAS."
                : "Hands-on workshops on live electric vehicles covering High-Voltage safety, BMS diagnostics, OEM ECU coding, and ADAS calibration."}
            </p>
          </div>

          <Link
            href="/book-service?service=engineers-training"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#0EA5E9]/25 transition-all"
          >
            <span>
              {isAr ? "سجّل في برامج التدريب" : "Apply for Engineers Training"}
            </span>
            <DirectionalArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5B. LATEST FROM OUR BLOG SECTION (Home Page)                               */
/* -------------------------------------------------------------------------- */
export function HomeBlogsSection({ lang }: SectionProps) {
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="home-blog"
      className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase text-[#0EA5E9]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {isAr ? "أدلة ومقالات هندسية" : "EV Insights & Guides"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "أحدث مقالات المدونة" : "Latest From Our Blog"}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "نصائح عملية من مهندسي رالي موتورز حول بطاريات السيارات الكهربائية، الشحن السريع في مصر، وحفظ قيمة سيارتك."
                : "Practical guides from Rally Motors engineers on EV battery care, fast charging in Egypt, and resale value protection."}
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] hover:border-[#0EA5E9] hover:text-[#0EA5E9] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC] transition-colors"
          >
            <span>{isAr ? "عرض جميع المقالات" : "View All Articles"}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0F19]">
                <img
                  src={post.image}
                  alt={post.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent" />
                <span className="absolute top-3 start-3 rounded-full bg-[#0EA5E9] px-3 py-1 text-[11px] font-extrabold text-white">
                  {post.categoryLabel[lang]}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-3 text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] mb-2.5">
                    <span dir="ltr">{post.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#EF4444]" />
                      {post.readTime[lang]}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors leading-snug">
                    {post.title[lang]}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] line-clamp-3">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs font-extrabold text-[#0EA5E9]">
                  <span>{isAr ? "اقرأ المقال" : "Read Article"}</span>
                  <DirectionalArrow className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. JOIN THE INNER CIRCLE SECTION                                           */
/* -------------------------------------------------------------------------- */
export function JoinInnerCircleSection({ lang }: SectionProps) {
  const isAr = lang === "ar";
  const [contact, setContact] = useState("");
  const [joined, setJoined] = useState(false);

  const perks = [
    isAr ? "أولوية حجز في أقسام الكهرباء" : "Priority EV & Luxury Bay Booking",
    isAr ? "عروض حصرية على زيوت شل والصيانة" : "Exclusive Shell Oil & Seasonal Offers",
    isAr ? "إشعارات فورية بوصول سيارات EV جديدة" : "Early Access to New EV Arrivals",
    isAr ? "فحص سنوي مجاني لبطارية الكهرباء" : "Annual Complimentary Battery SoH Check",
  ];

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem("rmg_inner_circle_v1") || "[]"
      );
      localStorage.setItem(
        "rmg_inner_circle_v1",
        JSON.stringify([...existing, { contact: contact.trim(), date: new Date().toISOString() }])
      );
    } catch {}
    setJoined(true);
    setContact("");
  };

  return (
    <section className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#1E293B] bg-gradient-to-br from-[#0B0F19] via-[#131A2A] to-[#082F49] p-8 sm:p-12 text-white shadow-2xl tech-grid-bg">
          <div className="pointer-events-none absolute -top-20 end-0 h-72 w-72 rounded-full bg-[#EF4444]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 start-0 h-72 w-72 rounded-full bg-[#0EA5E9]/20 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EF4444]/20 border border-[#EF4444]/40 px-3.5 py-1 text-xs font-extrabold text-[#FCA5A5]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {isAr ? "عضوية نادي رالي موتورز VIP" : "RALLY MOTORS VIP CLUB"}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {isAr ? "انضم إلى الدائرة الخاصة" : "Join the Inner Circle"}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                {isAr
                  ? "كن أول من يحصل على عروض الصيانة الحصرية، تنبيهات وصول أحدث السيارات الكهربائية لمصر، ودعوات فعاليات الأكاديمية."
                  : "Be first in line for exclusive maintenance offers, new EV showroom arrivals in Egypt, and VIP workshop privileges."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {perks.map((perk) => (
                  <div
                    key={perk}
                    className="flex items-center gap-2 text-xs font-bold text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0EA5E9] shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              {joined ? (
                <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-6 text-center space-y-2">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <div className="text-lg font-extrabold text-white">
                    {isAr
                      ? "أهلاً بك في الدائرة الخاصة!"
                      : "Welcome to the Inner Circle!"}
                  </div>
                  <p className="text-xs text-slate-200">
                    {isAr
                      ? "تم تسجيلك بنجاح وستصلك أحدث العروض الحصرية قريباً."
                      : "You're subscribed — expect VIP offers and EV arrival alerts soon."}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleJoin}
                  className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-6 space-y-4"
                >
                  <div className="text-sm font-extrabold text-white">
                    {isAr
                      ? "سجّل بريدك الإلكتروني أو رقم واتساب"
                      : "Enter your Email or WhatsApp Number"}
                  </div>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={
                        isAr
                          ? "البريد الإلكتروني أو رقم الموبايل..."
                          : "you@example.com or 010xxxxxxxx"
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0B0F19]/80 py-3 ps-10 pe-4 text-sm text-white placeholder:text-slate-400 focus:border-[#0EA5E9] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/30 transition-all cursor-pointer"
                  >
                    {isAr ? "انضم الآن مجاناً" : "Join the Inner Circle"}
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    {isAr
                      ? "بدون رسائل مزعجة — فقط عروض حصرية وتحديثات السيارات الكهربائية."
                      : "Zero spam — only VIP offers & EV launch alerts."}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
