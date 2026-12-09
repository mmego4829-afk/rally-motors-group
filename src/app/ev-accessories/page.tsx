"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  MessageCircle,
  CheckCircle2,
  X,
  Car,
  PlugZap,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  buildWhatsAppInquiryUrl,
  EV_ACCESSORIES,
  UI_TEXT,
} from "@/data/content";

export default function EvAccessoriesPage() {
  const { lang, addToCart } = useApp();
  const [query, setQuery] = useState("");
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EV_ACCESSORIES;
    return EV_ACCESSORIES.filter((item) =>
      [
        item.name,
        item.highlight,
        item.compatibility.en,
        item.compatibility.ar,
        item.category.en,
        item.category.ar,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EF4444]/15 px-3.5 py-1 text-xs font-extrabold text-[#EF4444]">
                <Truck className="h-3.5 w-3.5" />
                <span>
                  {isAr
                    ? "طلب مباشر أونلاين · توصيل سريع أو استلام من 6 أكتوبر"
                    : "Direct Online Ordering · Fast Delivery or 6th October Pickup"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {t.evCatalog.tabs.accessories}
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "محولات الشحن السريع CCS2-GBT و CCS2-CCS1 وجهاز Wizcar M3 Pro. اضغط على أي منتج لعرض التفاصيل الكاملة أو اطلب مباشرة أونلاين."
                  : "High-power CCS2-GBT & CCS2-CCS1 fast-charging adapters and Wizcar M3 Pro wireless CarPlay/Android Auto box. Click any item for full specs or order online."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/electric-cars"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <Car className="h-3.5 w-3.5 text-[#0EA5E9]" />
                <span>{t.evCatalog.tabs.cars}</span>
              </Link>
              <Link
                href="/ev-chargers"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <PlugZap className="h-3.5 w-3.5 text-[#0EA5E9]" />
                <span>{t.evCatalog.tabs.chargers}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex justify-end">
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isAr
                  ? "ابحث عن محول أو إكسسوار..."
                  : "Search adapter, Wizcar, CCS2..."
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

        {/* Upgraded Studio Accessories Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const waMessage = isAr
              ? `مرحباً رالي موتورز جروب، أرغب في الاستفسار عن: ${item.name}`
              : `Hello Rally Motors Group, I have a question about: ${item.name}.`;

            return (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
              >
                {/* Studio Product Image */}
                <Link
                  href={`/ev-accessories/${item.id}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0F19] block"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0EA5E9]/90 backdrop-blur-md px-3 py-1 text-[11px] font-extrabold text-white">
                      {item.highlight}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      {isAr ? "متوفر" : "In Stock"}
                    </span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
                    <span className="rounded-md bg-black/55 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-bold text-slate-200">
                      {item.category[lang]}
                    </span>
                    <span className="rounded-md bg-black/60 backdrop-blur-sm px-2.5 py-0.5 text-sm font-extrabold text-white">
                      {item.priceEgp.toLocaleString("en-US")}{" "}
                      <span className="text-[11px] text-[#38BDF8]">
                        {isAr ? "ج.م" : "EGP"}
                      </span>
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <Link href={`/ev-accessories/${item.id}`}>
                      <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors">
                        {item.name}
                      </h2>
                    </Link>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {item.description[lang]}
                    </p>

                    <div className="mt-4 rounded-xl border border-[#0EA5E9]/25 bg-[#0EA5E9]/5 p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]">
                        {t.evCatalog.specCompatibility}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.compatibility[lang]}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                    <Link
                      href={`/ev-accessories/${item.id}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 hover:bg-[#0EA5E9] hover:text-white px-4 py-2 text-xs font-extrabold text-[#0EA5E9] transition-all"
                    >
                      <span>{isAr ? "تفاصيل المنتج" : "View Product Details"}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: item.id,
                            name: item.name,
                            priceEgp: item.priceEgp,
                            category: "accessory",
                            specLabel: item.highlight,
                          })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#EF4444]/20 transition-all cursor-pointer"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>
                          {isAr ? "اطلب الآن / أضف للسلة" : "Order Online"}
                        </span>
                      </button>
                      <a
                        href={buildWhatsAppInquiryUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={isAr ? "استفسار واتساب" : "Ask on WhatsApp"}
                        className="inline-flex items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-2.5 text-emerald-600 dark:text-emerald-400 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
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
