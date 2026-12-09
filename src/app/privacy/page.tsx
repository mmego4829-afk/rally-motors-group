"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileText, Mail, Phone } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CONTACT_INFO } from "@/data/content";

export default function PrivacyPolicyPage() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const sections = isAr
    ? [
        {
          title: "1. البيانات التي نقوم بجمعها",
          body: "عند حجز خدمة صيانة أو إتمام طلب شراء أونلاين أو الاشتراك في نادي رالي موتورز VIP، نقوم بجمع البيانات الضرورية فقط مثل الاسم، رقم الهاتف، البريد الإلكتروني، عنوان التوصيل، وبيانات السيارة (الموديل، اللون، العداد) لتقديم الخدمة بدقة.",
        },
        {
          title: "2. كيف نستخدم بياناتك",
          body: "نستخدم بياناتك لتأكيد مواعيد الصيانة، تشغيل خدمة تتبع حالة السيارة المباشر (Live Car Status Tracker)، تجهيز وتوصيل طلبات الشواحن والإكسسوارات، وإرسال تحديثات الصيانة أو العروض الحصرية التي اخترت الاشتراك بها.",
        },
        {
          title: "3. التخزين المحلي (Local Storage) وتفضيلات الموقع",
          body: "يستخدم الموقع التخزين المحلي في متصفحك لحفظ تفضيلات اللغة (عربي/إنجليزي)، الوضع الليلي/النهاري، سلة المشتريات، وسجل حجوزاتك لسهولة التتبع دون الحاجة لإعادة إدخالها.",
        },
        {
          title: "4. حماية ومشاركة البيانات",
          body: "نلتزم بحماية خصوصية عملائنا ولا نقوم ببيع أو تأجير بياناتك الشخصية لأي طرف ثالث. تُشارك بيانات التوصيل فقط مع شركات الشحن المعتمدة عند اختيارك التوصيل للمنزل.",
        },
        {
          title: "5. حقوقك والتواصل معنا",
          body: "يمكنك في أي وقت طلب تحديث أو حذف بياناتك أو إلغاء الاشتراك من رسائل العروض عبر التواصل مع فريق خدمة العملاء على البريد الإلكتروني أو الهاتف الموضح أدناه.",
        },
      ]
    : [
        {
          title: "1. Information We Collect",
          body: "When you book a service, place an online order for EV chargers/accessories, or join the Inner Circle, we collect only the necessary details: your name, phone number, email address, delivery address (when applicable), and vehicle details (model, color, mileage).",
        },
        {
          title: "2. How We Use Your Information",
          body: "We use your information to schedule and deliver workshop maintenance, power your Live Car Status Tracker updates, fulfill and deliver online store orders, and share VIP offers if you opt in.",
        },
        {
          title: "3. Browser Storage & Preferences",
          body: "Our website uses local browser storage (`localStorage`) to remember your theme preference (Dark/Light), language choice (EN/AR), active shopping cart items, and recent tracking codes for a seamless experience.",
        },
        {
          title: "4. Data Protection & Sharing",
          body: "Rally Motors Group never sells or rents your personal data to third parties. Contact and address information is shared solely with trusted logistics partners when fulfilling home-delivery orders.",
        },
        {
          title: "5. Your Rights & Contact",
          body: "You may request access to, correction of, or deletion of your personal records at any time by contacting our service desk via email or phone below.",
        },
      ];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-extrabold text-emerald-500">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{isAr ? "حماية البيانات والخصوصية" : "Data Protection & Privacy"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
            {isAr
              ? "آخر تحديث: ديسمبر 2026 · رالي موتورز جروب — مصر"
              : "Last updated: December 2026 · Rally Motors Group — Egypt"}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 space-y-6 shadow-sm">
          {sections.map((sec) => (
            <section key={sec.title} className="space-y-2">
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {sec.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {sec.body}
              </p>
            </section>
          ))}

          <div className="pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4 text-[#64748B] dark:text-[#94A3B8]">
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 font-bold hover:text-[#0EA5E9]"
              >
                <Mail className="h-4 w-4 text-[#0EA5E9]" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-bold hover:text-[#EF4444]"
              >
                <Phone className="h-4 w-4 text-[#EF4444]" />
                <span dir="ltr">{CONTACT_INFO.phone}</span>
              </a>
            </div>
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 font-extrabold text-[#0EA5E9] hover:underline"
            >
              <FileText className="h-4 w-4" />
              <span>{isAr ? "شروط الاستخدام" : "Terms of Service"}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
