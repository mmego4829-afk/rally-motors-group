"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock,
  Calendar,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BLOG_POSTS, BlogCategory } from "@/data/blog";

export default function BlogPage() {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const [category, setCategory] = useState<"all" | BlogCategory>("all");
  const [query, setQuery] = useState("");

  const tabs: { id: "all" | BlogCategory; label: string }[] = [
    { id: "all", label: isAr ? "الكل" : "All Articles" },
    { id: "ev_tech", label: isAr ? "تقنيات EV" : "EV Tech" },
    { id: "charging", label: isAr ? "الشحن والمحولات" : "Charging" },
    { id: "maintenance", label: isAr ? "الصيانة وحفظ القيمة" : "Maintenance & Value" },
  ];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchCat = category === "all" || post.category === category;
      const matchQuery =
        !q ||
        [
          post.title.en,
          post.title.ar,
          post.excerpt.en,
          post.excerpt.ar,
          post.categoryLabel.en,
          post.categoryLabel.ar,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {isAr
                  ? "مدونة رالي موتورز جروب المعرفية"
                  : "Rally Motors Knowledge Hub"}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "المدونة وأدلة السيارات الكهربائية" : "EV & Automotive Blog"}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {isAr
                ? "مقالات هندسية وأدلة عملية حول صيانة السيارات الكهربائية، شحن البطاريات في مصر، مقارنات الموديلات، وحماية قيمة سيارتك."
                : "Engineering insights, EV battery care guides for Egypt, charging adapter breakdowns, and luxury maintenance tips."}
            </p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  category === tab.id
                    ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                    : "border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] text-[#475569] dark:text-[#94A3B8] hover:border-[#0EA5E9]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? "ابحث في المقالات..." : "Search articles..."}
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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] shadow-sm hover:shadow-2xl hover:shadow-[#0EA5E9]/15 hover:border-[#0EA5E9]/70 transition-all duration-300"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0F19]">
                <img
                  src={post.image}
                  alt={post.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent" />
                <span className="absolute top-4 start-4 rounded-full bg-[#0EA5E9] px-3 py-1 text-[11px] font-extrabold text-white">
                  {post.categoryLabel[lang]}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-3">
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Calendar className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#EF4444]" />
                      {post.readTime[lang]}
                    </span>
                  </div>

                  <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9] transition-colors leading-snug">
                    {post.title[lang]}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between text-xs font-extrabold">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">
                    {post.author[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#0EA5E9]">
                    <span>{isAr ? "اقرأ المقال" : "Read Article"}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
