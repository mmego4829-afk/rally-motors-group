"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Menu,
  X,
  Globe,
  ShoppingBag,
  ChevronDown,
  Car,
  PlugZap,
  Cable,
} from "lucide-react";
import { UI_TEXT } from "@/data/content";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const { theme, toggleTheme, lang, toggleLang, cartCount, setCartOpen } =
    useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [evMenuOpen, setEvMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const evMenuRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[lang];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      } else {
        setScrollProgress(0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (evMenuRef.current && !evMenuRef.current.contains(e.target as Node)) {
        setEvMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isEvRoute =
    pathname.startsWith("/electric-cars") ||
    pathname.startsWith("/ev-chargers") ||
    pathname.startsWith("/ev-accessories");

  const evDropdownItems = [
    {
      href: "/electric-cars",
      label: t.evCatalog.tabs.cars,
      icon: Car,
      badge: lang === "ar" ? "تواصل" : "Inquiry",
    },
    {
      href: "/ev-chargers",
      label: t.evCatalog.tabs.chargers,
      icon: PlugZap,
      badge: lang === "ar" ? "أونلاين" : "Shop",
    },
    {
      href: "/ev-accessories",
      label: t.evCatalog.tabs.accessories,
      icon: Cable,
      badge: lang === "ar" ? "أونلاين" : "Shop",
    },
  ];

  const linkClass = (active: boolean) =>
    `whitespace-nowrap rounded-xl px-3 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
      active
        ? "text-[#0EA5E9] bg-[#0EA5E9]/12"
        : "text-[#475569] dark:text-[#CBD5E1] hover:text-[#0EA5E9] dark:hover:text-[#0EA5E9] hover:bg-[#0EA5E9]/10"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "px-3 sm:px-6 lg:px-8 pt-2.5" : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative mx-auto transition-all duration-300 ${
          scrolled
            ? "max-w-7xl rounded-2xl border border-[#E2E8F0]/90 dark:border-[#0EA5E9]/25 bg-white/88 dark:bg-[#0B0F19]/88 backdrop-blur-2xl shadow-2xl shadow-black/15 dark:shadow-[#0EA5E9]/10"
            : "max-w-full rounded-none border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC]/90 dark:bg-[#0B0F19]/90 backdrop-blur-xl"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 text-start group focus:outline-none shrink-0"
          >
            <div className="flex items-center justify-center rounded-xl bg-[#0B0F19] dark:bg-transparent px-2.5 py-1.5 dark:p-0 border border-[#1E293B] dark:border-transparent transition-all">
              <img
                src="/images/logo-cropped.png"
                alt="Rally Motors Group"
                className={`w-auto object-contain group-hover:scale-105 transition-all duration-300 ${
                  scrolled ? "h-8 sm:h-9" : "h-9 sm:h-11"
                }`}
              />
            </div>
            <div className="hidden xl:block leading-tight border-s border-[#E2E8F0] dark:border-[#1E293B] ps-3">
              <div className="text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                RALLY MOTORS <span className="text-[#0EA5E9]">GROUP</span>
              </div>
              <div className="text-[10px] font-bold text-[#EF4444]">
                {t.tagline}
              </div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            <Link href="/#services" className={linkClass(pathname === "/")}>
              {t.nav.services}
            </Link>

            {/* EV Hub Dropdown */}
            <div className="relative" ref={evMenuRef}>
              <button
                type="button"
                onClick={() => setEvMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 cursor-pointer ${linkClass(
                  isEvRoute
                )}`}
              >
                <span>{t.nav.discoverEv}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    evMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {evMenuOpen && (
                <div className="absolute top-full start-0 mt-3 w-72 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/95 dark:bg-[#131A2A]/95 backdrop-blur-xl p-2 shadow-2xl">
                  {evDropdownItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setEvMenuOpen(false)}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors ${
                          active
                            ? "bg-[#0EA5E9]/15 text-[#0EA5E9]"
                            : "text-[#0F172A] dark:text-[#F8FAFC] hover:bg-slate-100 dark:hover:bg-[#1E293B]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[#0EA5E9] shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <span className="rounded-full bg-[#0EA5E9]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#0EA5E9]">
                          {item.badge}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/book-service"
              className={linkClass(pathname === "/book-service")}
            >
              {t.nav.bookService}
            </Link>

            <Link
              href="/track-car"
              className={linkClass(pathname === "/track-car")}
            >
              {t.nav.trackCar}
            </Link>

            <Link
              href="/blog"
              className={linkClass(pathname.startsWith("/blog"))}
            >
              {lang === "ar" ? "المدونة" : "Blog"}
            </Link>

            <Link
              href="/contact"
              className={linkClass(pathname === "/contact")}
            >
              {t.nav.contactUs}
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={lang === "ar" ? "سلة المشتريات" : "Shopping Cart"}
              className="relative flex h-9 items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/80 dark:bg-[#131A2A]/90 px-3 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#0EA5E9]" />
              <span className="hidden sm:inline">
                {lang === "ar" ? "السلة" : "Cart"}
              </span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EF4444] px-1.5 text-[10px] font-extrabold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Language Toggle EN | عربي */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle Language"
              className="flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/80 dark:bg-[#131A2A]/90 px-3 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span className={lang === "en" ? "text-[#0EA5E9]" : "opacity-50"}>
                EN
              </span>
              <span className="opacity-30">|</span>
              <span className={lang === "ar" ? "text-[#0EA5E9]" : "opacity-50"}>
                عربي
              </span>
            </button>

            {/* Theme Toggle Sun / Moon */}
            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark
              }
              aria-label={
                theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/80 dark:bg-[#131A2A]/90 text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0EA5E9] hover:text-[#0EA5E9] transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#0EA5E9]" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white/80 dark:bg-[#131A2A]/90 text-[#0F172A] dark:text-[#F8FAFC] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Bar cleanly inset inside rounded corners */}
        <div
          className={`pointer-events-none absolute bottom-0 h-[2px] overflow-hidden rounded-full bg-transparent transition-all duration-300 ${
            scrolled ? "inset-x-4" : "inset-x-0"
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#EF4444] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl rounded-b-2xl px-4 py-4 space-y-2 shadow-xl">
            <Link
              href="/#services"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
            >
              {t.nav.services}
            </Link>

            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#131A2A] p-2 space-y-1">
              <div className="px-2 py-1 text-[11px] font-extrabold uppercase text-[#0EA5E9]">
                {t.nav.discoverEv}
              </div>
              {evDropdownItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
                  >
                    <Icon className="h-4 w-4 text-[#0EA5E9]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/book-service"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
            >
              {t.nav.bookService}
            </Link>
            <Link
              href="/track-car"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
            >
              {t.nav.trackCar}
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
            >
              {lang === "ar" ? "المدونة" : "Blog"}
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#0EA5E9]/10 hover:text-[#0EA5E9]"
            >
              {t.nav.contactUs}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
