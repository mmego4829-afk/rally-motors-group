"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  Zap,
  MessageCircle,
  Clock,
  GraduationCap,
  Award,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { Language } from "@/types";
import { CONTACT_INFO, UI_TEXT } from "@/data/content";
import { HERO_BANNERS } from "@/data/heroBanners";

interface HeroSectionProps {
  lang: Language;
  onBookClick: () => void;
  onDiscoverClick: () => void;
}

const EV_BRANDS = ["Xiaomi EV", "Mercedes EQ", "BYD", "BMW iX"];

export default function HeroSection({
  lang,
  onBookClick,
  onDiscoverClick,
}: HeroSectionProps) {
  const t = UI_TEXT[lang];
  const isRtl = lang === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const totalSlides = HERO_BANNERS.length;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  const currentBanner = HERO_BANNERS[activeSlide];
  const statIcons = [Award, Zap, Clock, GraduationCap];

  const badgeStyles = {
    red: "bg-[#EF4444] text-white",
    cyan: "bg-[#0EA5E9] text-white",
    emerald: "bg-emerald-500 text-white",
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#070B14] text-[#F8FAFC]"
    >
      {/* Dynamic Backdrop synced with active banner */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={currentBanner.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20 scale-105 blur-[3px] transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#0B0F19]/92 to-[#070B14]/82" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-[#0B0F19]/60" />
        <div className="absolute inset-0 tech-grid-bg opacity-55" />
      </div>

      {/* Ambient Radial Accents */}
      <div className="pointer-events-none absolute -top-24 start-1/4 h-[420px] w-[420px] rounded-full bg-[#0EA5E9]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 end-1/4 h-[340px] w-[340px] rounded-full bg-[#EF4444]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/40 bg-[#0EA5E9]/15 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1
              className={`font-extrabold text-white ${
                isRtl
                  ? "text-3xl sm:text-5xl lg:text-[3.05rem] leading-[1.32]"
                  : "text-4xl sm:text-5xl lg:text-[3.4rem] tracking-tight leading-[1.08]"
              }`}
            >
              {t.hero.headlineStart}
              <span className="text-[#38BDF8]">{t.hero.headlineAccent}</span>
              {t.hero.headlineEnd}
            </h1>

            <p
              className={`max-w-xl text-sm sm:text-base lg:text-lg text-slate-300 ${
                isRtl ? "leading-[1.85]" : "leading-relaxed"
              }`}
            >
              {t.hero.subheadline}
            </p>

            {/* Brand Specialization Pills */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-extrabold uppercase text-slate-400">
                {t.hero.specialistsLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {EV_BRANDS.map((brand) => (
                  <span
                    key={brand}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    <Zap className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-xl shadow-[#EF4444]/30 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.ctaBook}</span>
                <DirectionalArrow className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDiscoverClick}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-xl shadow-[#0EA5E9]/30 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Zap className="h-4 w-4" />
                <span>{t.hero.ctaDiscover}</span>
              </button>

              <a
                href={CONTACT_INFO.whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 backdrop-blur-md px-4 py-3.5 text-xs sm:text-sm font-bold text-emerald-300 transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>
          </div>

          {/* Right Offers & Promotional Banners Carousel */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative rounded-3xl border border-white/15 bg-[#111827]/85 p-3.5 sm:p-4 shadow-2xl shadow-[#0EA5E9]/20 backdrop-blur-xl">
              {/* Top Carousel Header */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#EF4444]" />
                  <span className="text-xs font-extrabold text-white">
                    {isRtl ? "أحدث العروض والبانرز" : "Latest Offers & Campaigns"}
                  </span>
                </div>

                {/* Prev / Next Controls */}
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[11px] font-bold text-slate-400 me-1" dir="ltr">
                    0{activeSlide + 1} / 0{totalSlides}
                  </span>
                  <button
                    type="button"
                    onClick={isRtl ? nextSlide : prevSlide}
                    aria-label="Previous offer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-[#0EA5E9] hover:border-[#0EA5E9] text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={isRtl ? prevSlide : nextSlide}
                    aria-label="Next offer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-[#0EA5E9] hover:border-[#0EA5E9] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Banner Slide */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19]">
                <img
                  key={currentBanner.id}
                  src={currentBanner.image}
                  alt={currentBanner.title[lang]}
                  className="h-full w-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/55 to-[#070B14]/15" />

                {/* Top Badges */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold shadow-lg ${
                      badgeStyles[currentBanner.accent]
                    }`}
                  >
                    {currentBanner.badge[lang]}
                  </span>
                  <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-bold text-slate-100">
                    {currentBanner.tag[lang]}
                  </span>
                </div>

                {/* Bottom Offer Copy & CTA */}
                <div className="absolute bottom-4 inset-x-4 sm:inset-x-5 space-y-2.5">
                  <h2
                    className={`text-lg sm:text-2xl font-extrabold text-white ${
                      isRtl ? "leading-[1.35]" : "leading-snug"
                    }`}
                  >
                    {currentBanner.title[lang]}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 leading-relaxed">
                    {currentBanner.subtitle[lang]}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={currentBanner.ctaHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-4 py-2 text-xs font-extrabold text-white shadow-lg shadow-[#0EA5E9]/30 transition-all"
                    >
                      <span>{currentBanner.ctaLabel[lang]}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Slide Progress Dots & Quick Selectors */}
              <div className="mt-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {HERO_BANNERS.map((banner, idx) => (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={banner.title[lang]}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeSlide
                          ? "w-8 bg-[#0EA5E9]"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-[#EF4444]">
                  {t.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Glassmorphic Trust Stats Bar */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.hero.stats.map((stat, idx) => {
            const Icon = statIcons[idx];
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 hover:border-[#0EA5E9]/60 hover:bg-white/10 transition-all"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div
                    dir={stat.value.match(/^[+0-9/]/) ? "ltr" : undefined}
                    className={`text-base sm:text-lg font-extrabold text-white ${
                      isRtl ? "text-right" : "text-left"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {stat.label}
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
