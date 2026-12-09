"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  User,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BLOG_POSTS, BlogPost } from "@/data/blog";

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0EA5E9]"
        >
          <BackArrow className="h-4 w-4" />
          <span>{isAr ? "العودة للمدونة" : "Back to Blog"}</span>
        </Link>

        {/* Header */}
        <header className="space-y-4">
          <span className="inline-block rounded-full bg-[#0EA5E9]/15 px-3.5 py-1 text-xs font-extrabold text-[#0EA5E9]">
            {post.categoryLabel[lang]}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
            {post.title[lang]}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#0EA5E9]" />
              {post.author[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5" dir="ltr">
              <Calendar className="h-3.5 w-3.5 text-[#0EA5E9]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#EF4444]" />
              {post.readTime[lang]}
            </span>
          </div>
        </header>

        {/* Cover Image */}
        <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B0F19] shadow-xl">
          <img
            src={post.image}
            alt={post.title[lang]}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Key Takeaways Box */}
        <div className="rounded-2xl border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 p-6 space-y-3">
          <h2 className="text-sm font-extrabold uppercase text-[#0EA5E9]">
            {isAr ? "أهم النقاط" : "Key Takeaways"}
          </h2>
          <ul className="space-y-2">
            {post.takeaways.map((item) => (
              <li
                key={item.en}
                className="flex items-start gap-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0EA5E9] mt-0.5" />
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Sections */}
        <div className="space-y-6 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8">
          <p className="text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
            {post.excerpt[lang]}
          </p>
          {post.sections.map((sec) => (
            <section key={sec.heading.en} className="space-y-2.5 pt-2">
              <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {sec.heading[lang]}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {sec.body[lang]}
              </p>
            </section>
          ))}

          {/* CTA */}
          <div className="mt-6 pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr
                ? "هل تحتاج فحصاً أو استشارة لسيارتك؟"
                : "Need an EV diagnostic or maintenance check?"}
            </div>
            <Link
              href="/book-service"
              className="rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#EF4444]/25"
            >
              {isAr ? "احجز موعد صيانة" : "Book a Service"}
            </Link>
          </div>
        </div>

        {/* Related Posts */}
        <div className="space-y-4 pt-4">
          <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
            {isAr ? "مقالات أخرى" : "Related Articles"}
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] hover:border-[#0EA5E9] transition-all"
              >
                <img
                  src={rel.image}
                  alt={rel.title[lang]}
                  className="aspect-[16/9] w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-4">
                  <div className="text-[11px] font-bold text-[#0EA5E9]">
                    {rel.categoryLabel[lang]}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-[#0EA5E9]">
                    {rel.title[lang]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
