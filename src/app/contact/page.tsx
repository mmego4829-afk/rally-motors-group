"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BRANCHES, CONTACT_INFO, UI_TEXT } from "@/data/content";

export default function ContactPage() {
  const { lang } = useApp();
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  const inputBase =
    "w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#0EA5E9] focus:outline-none";

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="max-w-2xl space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#0EA5E9]">
              {t.contact.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t.contact.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              {t.contact.subtitle}
            </p>
          </div>
        </div>

        {/* 3 Direct Action Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Call Now */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:border-[#EF4444]/60 transition-all">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EF4444]/15 text-[#EF4444] mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.contact.callTitle}
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                {t.contact.callDesc}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-[#EF4444]/25 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">{t.contact.callBtn}</span>
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:border-emerald-500/60 transition-all">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 mb-4">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.contact.waTitle}
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                {t.contact.waDesc}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={CONTACT_INFO.whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-600/25 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.waBtn}</span>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm hover:border-[#0EA5E9]/60 transition-all">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9] mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.contact.emailTitle}
              </h2>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                {t.contact.emailDesc}
              </p>
            </div>
            <div className="mt-6">
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-4 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-[#0EA5E9]/25 transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{t.contact.emailBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Branches + Quick Inquiry Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Branches & Hours */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0EA5E9]">
                <Building2 className="h-5 w-5" />
                <h3 className="text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                  {isAr ? "فروعنا في مدينة 6 أكتوبر" : "Our 6th of October Branches"}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    <MapPin className="h-4 w-4 text-[#0EA5E9]" />
                    <span>{BRANCHES["october-main"][lang]}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {isAr
                      ? "الصيانة المتكاملة، قسم السيارات الكهربائية، الشواحن، وأكاديمية تدريب المهندسين."
                      : "Full mechanical & EV maintenance bays, EV chargers store, and Engineers Training Academy."}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    <MapPin className="h-4 w-4 text-[#EF4444]" />
                    <span>{BRANCHES["luxury-center"][lang]}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {isAr
                      ? "مركز مخصص لسيارات مرسيدس EQ و BMW iX ومعرض السيارات الكهربائية الفاخرة."
                      : "Dedicated Mercedes EQ, BMW iX & luxury diagnostics center plus EV Showroom."}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EF4444]/15 text-[#EF4444]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.contact.hoursLabel}
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                  {t.contact.hoursValue}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-7 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {isAr ? "أرسل لنا رسالة سريعة" : "Send Us a Quick Message"}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8]">
              {isAr
                ? "اكتب استفسارك وسيتواصل معك فريق خدمة العملاء في أقرب وقت."
                : "Leave your details and our customer care team will reach back promptly."}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-2">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <div className="text-base font-extrabold text-[#0F172A] dark:text-white">
                  {isAr ? "تم إرسال رسالتك بنجاح!" : "Message Received!"}
                </div>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {isAr
                    ? "شكراً لتواصلك مع رالي موتورز جروب. سنعاود الاتصال بك قريباً."
                    : "Thank you for contacting Rally Motors Group. Our team will get back to you shortly."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-xl bg-[#0EA5E9] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {isAr ? "إرسال رسالة أخرى" : "Send Another Message"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                      {isAr ? "الاسم *" : "Your Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isAr ? "الاسم بالكامل" : "Full Name"}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                      {isAr ? "رقم الهاتف *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxxx"
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                    {isAr ? "الرسالة *" : "Message *"}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isAr
                        ? "اكتب موديل السيارة أو استفسارك هنا..."
                        : "Tell us your car model or inquiry..."
                    }
                    className={inputBase}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#0EA5E9]/25 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{isAr ? "إرسال الرسالة" : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
