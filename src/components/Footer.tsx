"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { CONTACT_INFO, UI_TEXT } from "@/data/content";
import { useApp } from "@/context/AppContext";

export default function Footer() {
  const { lang } = useApp();
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  return (
    <footer className="bg-white dark:bg-[#080B12] border-t border-[#E2E8F0] dark:border-[#1E293B] pt-14 pb-24 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Balanced 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 pb-10 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          {/* Column 1: Brand, About & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 w-fit group">
              <div className="flex items-center justify-center rounded-xl bg-[#0B0F19] dark:bg-transparent px-2.5 py-1.5 dark:p-0 border border-[#1E293B] dark:border-transparent">
                <img
                  src="/images/logo-cropped.png"
                  alt="Rally Motors Group"
                  className="h-10 w-auto object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                  RALLY MOTORS <span className="text-[#0EA5E9]">GROUP</span>
                </div>
                <div className="text-[11px] font-bold text-[#EF4444]">
                  {t.tagline}
                </div>
              </div>
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {t.footer.about}
            </p>

            <div className="space-y-2 pt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#0EA5E9] shrink-0" />
                <span>
                  {isAr
                    ? "مدينة 6 أكتوبر & القاهرة الجديدة، مصر"
                    : "6th of October City & New Cairo, Egypt"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#EF4444] shrink-0" />
                <span>{t.contact.hoursValue}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
              {t.footer.quickLinks}
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#64748B] dark:text-[#94A3B8]">
              <li>
                <Link
                  href="/#services"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href="/book-service"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.nav.bookService}
                </Link>
              </li>
              <li>
                <Link
                  href="/track-car"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.nav.trackCar}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {isAr ? "المدونة" : "Blog"}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.nav.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: EV Showroom & Store */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "معرض ومتجر الكهرباء" : "EV Hub & Store"}
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#64748B] dark:text-[#94A3B8]">
              <li>
                <Link
                  href="/electric-cars"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.evCatalog.tabs.cars}
                </Link>
              </li>
              <li>
                <Link
                  href="/ev-chargers"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.evCatalog.tabs.chargers}
                </Link>
              </li>
              <li>
                <Link
                  href="/ev-accessories"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {t.evCatalog.tabs.accessories}
                </Link>
              </li>
              <li>
                <Link
                  href="/book-service?service=engineers-training"
                  className="hover:text-[#0EA5E9] transition-colors"
                >
                  {isAr ? "أكاديمية تدريب المهندسين" : "Engineers Training"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Channels Cards */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
              {t.footer.contactHeading}
            </div>
            <div className="space-y-2.5">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#131A2A] px-3.5 py-2.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#EF4444] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EF4444]/15 text-[#EF4444] shrink-0">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <span dir="ltr">{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={CONTACT_INFO.whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#131A2A] px-3.5 py-2.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-emerald-500 transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500 shrink-0">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <span>{t.contact.waBtn}</span>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#131A2A] px-3.5 py-2.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9] shrink-0">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>© 2026 Rally Motors Group. {t.footer.rights}</span>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <Link
              href="/terms"
              className="hover:text-[#0EA5E9] transition-colors"
            >
              {isAr ? "شروط الاستخدام" : "Terms of Service"}
            </Link>
            <span className="opacity-30">|</span>
            <Link
              href="/privacy"
              className="hover:text-[#0EA5E9] transition-colors"
            >
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
