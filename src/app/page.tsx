"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Car,
  PlugZap,
  Cable,
  ArrowRight,
  ArrowLeft,
  Radio,
  PhoneCall,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { EV_ACCESSORIES, EV_CARS, EV_CHARGERS, UI_TEXT } from "@/data/content";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import InteractiveCar3D from "@/components/InteractiveCar3D";
import {
  AcademySpotlightSection,
  BrandsPartnersStrip,
  HomeBlogsSection,
  JoinInnerCircleSection,
  JourneyAcrossCitySection,
  UnlockFutureValueSection,
  ValuedClientsSection,
} from "@/components/HomeSections";

export default function HomePage() {
  const { lang } = useApp();
  const router = useRouter();
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const evHubCards = [
    {
      href: "/electric-cars",
      icon: Car,
      title: t.evCatalog.tabs.cars,
      count: `${EV_CARS.length} ${isAr ? "موديلات" : "Models"}`,
      badge: isAr ? "للتواصل والاستفسار" : "Contact & Inquiry",
      badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
      desc: isAr
        ? "مرسيدس EQE / EQA، بي واي دي Sealion 7 / Song L / Seagull، و BMW iX3 المتاحة في مصر."
        : "Mercedes EQE & EQA, BYD Sealion 7, Song L, Seagull & BMW iX3 available in Egypt.",
    },
    {
      href: "/ev-chargers",
      icon: PlugZap,
      title: t.evCatalog.tabs.chargers,
      count: `${EV_CHARGERS.length} ${isAr ? "منتجات" : "Products"}`,
      badge: isAr ? "طلب مباشر أونلاين" : "Order Online",
      badgeClass: "bg-[#0EA5E9]/15 text-[#0EA5E9]",
      desc: isAr
        ? "شواحن Zencar الأصلية المتنقلة والمنزلية من 3.5 إلى 22 كيلووات (GB/T و Type 2) بالطلب المباشر."
        : "Original Zencar 3.5kW–22kW portable & wall-box chargers (GB/T & Type 2) with online checkout.",
    },
    {
      href: "/ev-accessories",
      icon: Cable,
      title: t.evCatalog.tabs.accessories,
      count: `${EV_ACCESSORIES.length} ${isAr ? "منتجات" : "Products"}`,
      badge: isAr ? "طلب مباشر أونلاين" : "Order Online",
      badgeClass: "bg-[#EF4444]/15 text-[#EF4444]",
      desc: isAr
        ? "محولات الشحن السريع Olink 400A CCS2-GBT، محول CCS2-CCS1، وجهاز Wizcar M3 Pro."
        : "Olink 400A CCS2-GBT & CCS2-CCS1 fast-charging adapters plus Wizcar M3 Pro media box.",
    },
  ];

  return (
    <>
      <HeroSection
        lang={lang}
        onBookClick={() => router.push("/book-service")}
        onDiscoverClick={() => router.push("/electric-cars")}
      />

      {/* Trusted EV & Luxury Brands Strip */}
      <BrandsPartnersStrip lang={lang} />

      {/* Interactive 3D EV Diagnostic & Service Explorer */}
      <InteractiveCar3D lang={lang} />

      {/* Our Core Services Section (All 15 Services) */}
      <ServicesSection
        lang={lang}
        onSelectServiceForBooking={(serviceId) =>
          router.push(`/book-service?service=${encodeURIComponent(serviceId)}`)
        }
      />

      {/* EV Hub Dedicated Pages Showcase */}
      <section className="py-16 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white/45 dark:bg-[#0D1322]/55 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-9">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#0EA5E9]">
              {t.evCatalog.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t.evCatalog.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {t.evCatalog.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {evHubCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:shadow-xl hover:shadow-[#0EA5E9]/10 hover:border-[#0EA5E9]/60 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9] group-hover:scale-105 transition-transform">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${card.badgeClass}`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs font-extrabold text-[#0EA5E9]">
                    <span>{card.count}</span>
                    <span className="inline-flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform">
                      <span>{isAr ? "تصفح الصفحة" : "Explore Page"}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unlock Your Car's Future Value Section */}
      <UnlockFutureValueSection lang={lang} />

      {/* Our Journey Across the City (2011 - 2025 + Locations) */}
      <JourneyAcrossCitySection lang={lang} />

      {/* Hear From Our Valued Clients Section */}
      <ValuedClientsSection lang={lang} />

      {/* Rally EV Technical Training Academy Spotlight */}
      <AcademySpotlightSection lang={lang} />

      {/* Latest From Our Blog Section */}
      <HomeBlogsSection lang={lang} />

      {/* Join the Inner Circle Section */}
      <JoinInnerCircleSection lang={lang} />

      {/* Quick Action Strip to Advanced Tracker & Contact */}
      <section className="py-16 bg-white/45 dark:bg-[#0D1322]/55 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/track-car"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 shadow-sm hover:border-[#0EA5E9] transition-all"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-500">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>{t.tracker.liveSyncBadge}</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9]">
                {t.tracker.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "تابع حالة سيارتك داخل الورشة، تقرير الفحص الفني، ونسبة الإنجاز لحظياً."
                  : "Inspect live workshop progress, diagnostics checklist, and pickup time."}
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0EA5E9]/15 text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white transition-colors">
              <DirectionalArrow className="h-5 w-5" />
            </div>
          </Link>

          <Link
            href="/contact"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 shadow-sm hover:border-[#EF4444] transition-all"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EF4444]/10 px-3 py-1 text-[11px] font-bold text-[#EF4444]">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>24/7 Support · 01050000343</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#EF4444]">
                {t.contact.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "تواصل معنا عبر الهاتف أو واتساب أو البريد الإلكتروني أو قم بزيارة فروعنا في 6 أكتوبر."
                  : "Call, WhatsApp, email, or visit our 6th of October Main & Luxury centers."}
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EF4444]/15 text-[#EF4444] group-hover:bg-[#EF4444] group-hover:text-white transition-colors">
              <DirectionalArrow className="h-5 w-5" />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
