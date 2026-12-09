"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BatteryCharging,
  Gauge,
  Zap,
  MessageCircle,
  Phone,
  CheckCircle2,
  X,
  Info,
  PlugZap,
  Cable,
  ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  buildWhatsAppInquiryUrl,
  CONTACT_INFO,
  EV_CARS,
  UI_TEXT,
} from "@/data/content";

const BRAND_FILTERS = ["All", "Mercedes-Benz EQ", "BYD", "BMW i"];

export default function ElectricCarsPage() {
  const { lang } = useApp();
  const [query, setQuery] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EV_CARS.filter((car) => {
      const matchesBrand = brandFilter === "All" || car.brand === brandFilter;
      const matchesQuery =
        !q ||
        [
          car.name,
          car.brand,
          car.year,
          car.range,
          car.power,
          car.spec,
          car.bodyStyle.en,
          car.bodyStyle.ar,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesBrand && matchesQuery;
    });
  }, [query, brandFilter]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
                <Zap className="h-3.5 w-3.5" />
                <span>
                  {isAr
                    ? "معرض السيارات الكهربائية — مدينة 6 أكتوبر"
                    : "EV Sales Showroom — 6th of October City"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {t.evCatalog.tabs.cars}
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "تصفح أحدث السيارات الكهربائية المتوفرة في مصر. اضغط على أي سيارة لعرض المواصفات الكاملة والتفاصيل، والتواصل المباشر مع مستشاري المبيعات."
                  : "Browse ready-to-deliver electric vehicles in Egypt. Click any vehicle to explore full technical specs and connect directly with our EV sales advisors."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/ev-chargers"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <PlugZap className="h-3.5 w-3.5 text-[#0EA5E9]" />
                <span>{t.evCatalog.tabs.chargers}</span>
              </Link>
              <Link
                href="/ev-accessories"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <Cable className="h-3.5 w-3.5 text-[#EF4444]" />
                <span>{t.evCatalog.tabs.accessories}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Direct Inquiry Notice Banner */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 p-4 text-xs sm:text-sm text-[#0F172A] dark:text-[#E2E8F0]">
          <Info className="h-5 w-5 shrink-0 text-[#0EA5E9] mt-0.5" />
          <span>
            {isAr
              ? "ملاحظة: شراء ومعاينة السيارات الكهربائية يتم عبر التواصل المباشر (واتساب أو اتصال) لمعرفة السعر اليومي، الفئات والألوان المتاحة، وبرامج الضمان."
              : "Note: Electric vehicle purchases & showroom viewings are arranged via direct contact (WhatsApp or phone) for live pricing, trims, colors, and EV warranty packages."}
          </span>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {BRAND_FILTERS.map((brand) => {
              const active = brandFilter === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setBrandFilter(brand)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                      : "border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] text-[#475569] dark:text-[#94A3B8] hover:border-[#0EA5E9]"
                  }`}
                >
                  {brand === "All" ? (isAr ? "الكل" : "All Brands") : brand}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? "ابحث باسم السيارة أو المدى..."
                  : "Search EV model, year, range..."
              }
              className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] py-2.5 ps-10 pe-9 text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#0EA5E9] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 end-3 -translate-y-1/2 text-[#64748B] hover:text-[#EF4444] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Upgraded Studio Photo Car Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => {
            const waMessage = isAr
              ? `مرحباً رالي موتورز جروب، أود الاستفسار عن السيارة الكهربائية: ${car.name}`
              : `Hello Rally Motors Group, I would like to inquire about the ${car.name}.`;

            return (
              <div
                key={car.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
              >
                {/* Full-Bleed Studio Image */}
                <Link
                  href={`/electric-cars/${car.id}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0F19] block"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-transparent to-[#0B0F19]/30" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-bold text-white">
                      {car.brand}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      {t.evCatalog.availableEgypt}
                    </span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-[11px] font-bold text-slate-200">
                    <span className="rounded-md bg-black/50 backdrop-blur-sm px-2 py-0.5">
                      {car.bodyStyle[lang]}
                    </span>
                    <span className="font-mono rounded-md bg-[#0EA5E9]/25 border border-[#0EA5E9]/40 px-2 py-0.5 text-[#7DD3FC]">
                      {car.year}
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <Link href={`/electric-cars/${car.id}`}>
                      <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors leading-snug">
                        {car.name}
                      </h2>
                    </Link>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {car.description[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#0EA5E9]/10 px-2.5 py-1 text-[11px] font-bold text-[#0EA5E9]">
                        <BatteryCharging className="h-3.5 w-3.5" />
                        {car.range}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] px-2.5 py-1 text-[11px] font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                        <Gauge className="h-3.5 w-3.5 text-[#EF4444]" />
                        {car.power}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] px-2.5 py-1 text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
                        <Zap className="h-3.5 w-3.5 text-[#0EA5E9]" />
                        {car.spec}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                    <Link
                      href={`/electric-cars/${car.id}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 hover:bg-[#0EA5E9] hover:text-white px-4 py-2.5 text-xs font-extrabold text-[#0EA5E9] transition-all"
                    >
                      <span>
                        {isAr ? "عرض المواصفات والتفاصيل" : "View Full Specs"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <div className="flex gap-2">
                      <a
                        href={buildWhatsAppInquiryUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t.evCatalog.inquireCarBtn}</span>
                      </a>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        title={CONTACT_INFO.phone}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#EF4444] hover:text-[#EF4444] px-3.5 py-2.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
