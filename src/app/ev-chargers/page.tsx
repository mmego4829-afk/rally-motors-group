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
  Cable,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { buildWhatsAppInquiryUrl, EV_CHARGERS, UI_TEXT } from "@/data/content";

const CONNECTOR_FILTERS = ["All", "GB/T", "Type 2", "AC 3-Phase"];

export default function EvChargersPage() {
  const { lang, addToCart } = useApp();
  const [query, setQuery] = useState("");
  const [connectorFilter, setConnectorFilter] = useState("All");
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  const filteredChargers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EV_CHARGERS.filter((ch) => {
      const matchesConn =
        connectorFilter === "All" || ch.connector === connectorFilter;
      const matchesQuery =
        !q ||
        [ch.name, ch.power, ch.connector, ch.cableLength, ch.type.en, ch.type.ar]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesConn && matchesQuery;
    });
  }, [query, connectorFilter]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
                <Truck className="h-3.5 w-3.5" />
                <span>
                  {isAr
                    ? "طلب مباشر أونلاين · توصيل لجميع المحافظات أو استلام من المركز"
                    : "Direct Online Ordering · Nationwide Delivery or Center Pickup"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {t.evCatalog.tabs.chargers}
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "شواحن Zencar الأصلية المتنقلة والمنزلية بقدرات من 3.5 إلى 22 كيلووات. اضغط على أي منتج لعرض التفاصيل الكاملة أو اطلبه مباشرة أونلاين."
                  : "Original Zencar portable & wall-box chargers from 3.5 kW to 22 kW. Click any charger for full specs & box contents, or order directly online."}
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
                href="/ev-accessories"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <Cable className="h-3.5 w-3.5 text-[#EF4444]" />
                <span>{t.evCatalog.tabs.accessories}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CONNECTOR_FILTERS.map((conn) => {
              const active = connectorFilter === conn;
              return (
                <button
                  key={conn}
                  type="button"
                  onClick={() => setConnectorFilter(conn)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                      : "border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] text-[#475569] dark:text-[#94A3B8] hover:border-[#0EA5E9]"
                  }`}
                >
                  {conn === "All" ? (isAr ? "الكل" : "All Connectors") : conn}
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
                  ? "ابحث عن شاحن، القدرة، الطول..."
                  : "Search charger, kW, cable..."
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

        {/* Upgraded Studio Product Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredChargers.map((charger) => {
            const waMessage = isAr
              ? `مرحباً رالي موتورز جروب، أرغب في الاستفسار عن الشاحن: ${charger.name}`
              : `Hello Rally Motors Group, I have a question about: ${charger.name}.`;

            return (
              <div
                key={charger.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
              >
                {/* Studio Product Image */}
                <Link
                  href={`/ev-chargers/${charger.id}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0F19] block"
                >
                  <img
                    src={charger.image}
                    alt={charger.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                    <span className="rounded-full bg-[#0EA5E9] px-3 py-1 text-xs font-extrabold text-white shadow-md">
                      {charger.power}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 backdrop-blur-md border border-emerald-400/40 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      {isAr ? "متوفر الآن" : "In Stock"}
                    </span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
                    <span className="rounded-md bg-black/55 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-bold text-slate-200">
                      {charger.type[lang]}
                    </span>
                    <span className="rounded-md bg-black/60 backdrop-blur-sm px-2.5 py-0.5 text-sm font-extrabold text-white">
                      {charger.priceEgp.toLocaleString("en-US")}{" "}
                      <span className="text-[11px] text-[#38BDF8]">
                        {isAr ? "ج.م" : "EGP"}
                      </span>
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <Link href={`/ev-chargers/${charger.id}`}>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors leading-snug">
                        {charger.name}
                      </h2>
                    </Link>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {charger.description[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-lg bg-[#0EA5E9]/10 px-2.5 py-1 text-[11px] font-bold text-[#0EA5E9]">
                        {t.evCatalog.specConnector}: {charger.connector}
                      </span>
                      <span className="rounded-lg bg-slate-100 dark:bg-[#1E293B] px-2.5 py-1 text-[11px] font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                        {t.evCatalog.specCable}: {charger.cableLength}
                      </span>
                      <span className="rounded-lg bg-slate-100 dark:bg-[#1E293B] px-2.5 py-1 text-[11px] font-bold text-[#475569] dark:text-[#94A3B8]">
                        {charger.phase[lang]}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-2">
                    <Link
                      href={`/ev-chargers/${charger.id}`}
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
                            id: charger.id,
                            name: charger.name,
                            priceEgp: charger.priceEgp,
                            category: "charger",
                            specLabel: `${charger.power} · ${charger.connector} · ${charger.cableLength}`,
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
