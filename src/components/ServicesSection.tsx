"use client";

import React, { useState } from "react";
import {
  Zap,
  BatteryCharging,
  Cpu,
  Code2,
  ShieldCheck,
  GraduationCap,
  Wrench,
  Gauge,
  CircuitBoard,
  Wind,
  Disc,
  Paintbrush,
  SearchCheck,
  Droplets,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Language, ServiceCategory, ServiceIconKey } from "@/types";
import { SERVICES, UI_TEXT } from "@/data/content";

interface ServicesSectionProps {
  lang: Language;
  onSelectServiceForBooking: (serviceId: string) => void;
}

const ICON_MAP: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string }>
> = {
  zap: Zap,
  battery: BatteryCharging,
  cpu: Cpu,
  code: Code2,
  shield: ShieldCheck,
  graduation: GraduationCap,
  wrench: Wrench,
  gauge: Gauge,
  circuit: CircuitBoard,
  wind: Wind,
  disc: Disc,
  paintbrush: Paintbrush,
  search: SearchCheck,
  droplet: Droplets,
  sparkles: Sparkles,
};

export default function ServicesSection({
  lang,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const t = UI_TEXT[lang];
  const isRtl = lang === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const filterTabs: { key: ServiceCategory; label: string }[] = [
    { key: "all", label: t.services.tabs.all },
    { key: "ev_software", label: t.services.tabs.ev_software },
    { key: "mechanical_body", label: t.services.tabs.mechanical_body },
    { key: "care_training", label: t.services.tabs.care_training },
  ];

  const filteredServices =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#0EA5E9]">
              {t.services.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t.services.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {t.services.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveCategory(tab.key)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                      : "border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] text-[#475569] dark:text-[#94A3B8] hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Upgraded Visual Service Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const Icon = ICON_MAP[service.icon];
            const isEv = service.category === "ev_software";

            return (
              <div
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
              >
                {/* Studio Photo Header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0F19]">
                  <img
                    src={service.image}
                    alt={service.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl backdrop-blur-md border ${
                        isEv
                          ? "bg-[#0EA5E9]/25 border-[#0EA5E9]/50 text-[#38BDF8]"
                          : "bg-black/50 border-white/15 text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {service.highlight && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-extrabold backdrop-blur-md ${
                          service.id === "shell-oils-offer"
                            ? "bg-[#EF4444]/90 text-white"
                            : "bg-[#0EA5E9]/90 text-white"
                        }`}
                      >
                        {service.highlight[lang]}
                      </span>
                    )}
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-3 inset-x-4">
                    <h3 className="text-lg font-extrabold text-white drop-shadow-sm group-hover:text-[#38BDF8] transition-colors">
                      {service.title[lang]}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.description[lang]}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] group-hover:bg-[#EF4444] group-hover:border-[#EF4444] group-hover:text-white px-4 py-2.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC] transition-all cursor-pointer"
                    >
                      <span>{t.services.bookBtn}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
