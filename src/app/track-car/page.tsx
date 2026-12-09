"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  ClipboardCheck,
  Wrench,
  ShieldCheck,
  CarFront,
  Radio,
  AlertCircle,
  UserCheck,
  Clock,
  BatteryCharging,
  MapPin,
  MessageCircle,
  Phone,
  Activity,
  Loader2,
  CircleDashed,
  CalendarPlus,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  BRANCHES,
  buildWhatsAppInquiryUrl,
  CONTACT_INFO,
  SERVICES,
  TRACKER_STAGES,
  UI_TEXT,
} from "@/data/content";

const STAGE_ICONS = [ClipboardCheck, Wrench, ShieldCheck, CarFront];

function AdvancedTrackerContent() {
  const { lang, bookings } = useApp();
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code");
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";

  const [trackedCode, setTrackedCode] = useState<string>("RMG-104");
  const [inputCode, setInputCode] = useState<string>("RMG-104");

  useEffect(() => {
    if (codeParam) {
      const upper = codeParam.trim().toUpperCase();
      setTrackedCode(upper);
      setInputCode(upper);
    }
  }, [codeParam]);

  const activeBooking = bookings.find(
    (b) => b.trackingCode.toLowerCase() === trackedCode.trim().toLowerCase()
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      setTrackedCode(inputCode.trim().toUpperCase());
    }
  };

  const getServiceTitle = (serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    return found ? found.title[lang] : serviceId;
  };

  const progressPercent = activeBooking
    ? ((activeBooking.stage + 1) / 4) * 100
    : 0;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Banner */}
        <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 sm:p-10 tech-grid-bg">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>{t.tracker.liveSyncBadge}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {t.tracker.title}
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
                {isAr
                  ? "تابع مراحل صيانة سيارتك لحظياً، تقارير الفحص الفني، المهندس المسؤول، ونسبة تقدم العمل داخل المركز."
                  : "Track your vehicle's live workshop progress, multi-point diagnostic telemetry, assigned specialist engineer, and estimated pickup time."}
              </p>
            </div>

            <Link
              href="/book-service"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-5 py-3 text-xs font-extrabold text-white shadow-md shadow-[#EF4444]/25 transition-colors"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>{t.nav.bookService}</span>
            </Link>
          </div>

          {/* Search Bar + Quick-Test Chips */}
          <form
            onSubmit={handleSearch}
            className="mt-7 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 start-4 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder={t.tracker.inputPlaceholder}
                className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] py-3.5 ps-11 pe-4 font-mono text-sm font-bold uppercase text-[#0F172A] dark:text-[#F8FAFC] placeholder:font-sans placeholder:normal-case placeholder:font-normal placeholder:text-[#94A3B8] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-8 py-3.5 text-sm font-extrabold text-white shadow-md shadow-[#0EA5E9]/25 transition-colors cursor-pointer"
            >
              {t.tracker.searchBtn}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#64748B] dark:text-[#94A3B8]">
              {t.tracker.quickChipsLabel}
            </span>
            {bookings.map((b) => {
              const isSelected =
                b.trackingCode.toLowerCase() ===
                trackedCode.trim().toLowerCase();
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setInputCode(b.trackingCode);
                    setTrackedCode(b.trackingCode);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0EA5E9] text-white shadow-sm shadow-[#0EA5E9]/30"
                      : "border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] text-[#334155] dark:text-[#CBD5E1] hover:border-[#0EA5E9]"
                  }`}
                >
                  <span className="font-mono">{b.trackingCode}</span>
                  <span className="opacity-75">· {b.vehicleModel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Vehicle Telemetry & Advanced Breakdown */}
        {activeBooking ? (
          <div className="space-y-6">
            {/* Top Progress & Vehicle Meta Card */}
            <div className="rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-lg bg-[#0EA5E9]/15 px-3 py-1 font-mono text-sm font-extrabold text-[#0EA5E9]">
                      {activeBooking.trackingCode}
                    </span>
                    {activeBooking.bayNumber && (
                      <span className="rounded-lg bg-slate-100 dark:bg-[#1E293B] px-3 py-1 font-mono text-xs font-bold text-[#0F172A] dark:text-[#CBD5E1]">
                        {activeBooking.bayNumber}
                      </span>
                    )}
                    {activeBooking.batterySoH && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <BatteryCharging className="h-3.5 w-3.5" />
                        SoH {activeBooking.batterySoH}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    {activeBooking.vehicleModel}
                  </h2>
                  <div className="mt-1 text-xs sm:text-sm font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    {getServiceTitle(activeBooking.serviceId)} ·{" "}
                    {activeBooking.vehicleColor} · {activeBooking.mileage} KM
                  </div>
                </div>

                {/* Progress Percentage Pill */}
                <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-5 py-3.5 text-center min-w-[160px]">
                  <div className="text-[11px] font-bold uppercase text-[#64748B]">
                    {isAr ? "نسبة الإنجاز" : "Completion"}
                  </div>
                  <div className="text-3xl font-extrabold text-[#0EA5E9]">
                    {progressPercent}%
                  </div>
                  <div className="text-[11px] font-bold text-[#0F172A] dark:text-[#CBD5E1]">
                    {TRACKER_STAGES[activeBooking.stage].title[lang]}
                  </div>
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div className="space-y-2">
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#1E293B]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      activeBooking.stage === 3
                        ? "bg-gradient-to-r from-[#0EA5E9] to-emerald-500"
                        : "bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#EF4444]"
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Key Workshop Info Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2">
                <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <UserCheck className="h-5 w-5 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#64748B]">
                      {isAr ? "المهندس المسؤول" : "Assigned Engineer"}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {activeBooking.assignedEngineer
                        ? activeBooking.assignedEngineer[lang]
                        : isAr
                        ? "فريق رالي موتورز المعتمد"
                        : "Rally Motors Certified Team"}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <Clock className="h-5 w-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#64748B]">
                      {isAr ? "الوقت المتوقع للاستلام" : "Est. Pickup"}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {activeBooking.estimatedPickup
                        ? activeBooking.estimatedPickup[lang]
                        : activeBooking.preferredDate}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <MapPin className="h-5 w-5 text-[#0EA5E9] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#64748B]">
                      {t.tracker.branchLabel}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {BRANCHES[activeBooking.branch][lang]}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4">
                  <Activity className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#64748B]">
                      {t.tracker.customerLabel}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {activeBooking.fullName}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Stage Visual Stepper with Engineer Notes */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {TRACKER_STAGES.map((stageObj, idx) => {
                const Icon = STAGE_ICONS[idx];
                const isCompleted = idx < activeBooking.stage;
                const isCurrent = idx === activeBooking.stage;
                const isDoneAll = activeBooking.stage === 3 && idx === 3;
                const note = activeBooking.stageNotes?.[idx]?.[lang];

                return (
                  <div
                    key={stageObj.title.en}
                    className={`rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                      isCurrent
                        ? isDoneAll
                          ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10"
                          : "border-[#0EA5E9] bg-[#0EA5E9]/10 shadow-lg shadow-[#0EA5E9]/15"
                        : isCompleted
                        ? "border-emerald-500/40 bg-white dark:bg-[#131A2A]"
                        : "border-[#E2E8F0] dark:border-[#1E293B] bg-white/60 dark:bg-[#131A2A]/60 opacity-65"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                            isCurrent
                              ? isDoneAll
                                ? "bg-emerald-500 text-white"
                                : "bg-[#0EA5E9] text-white"
                              : isCompleted
                              ? "bg-emerald-500/20 text-emerald-500"
                              : "bg-slate-200 dark:bg-[#1E293B] text-[#64748B]"
                          }`}
                        >
                          {isCompleted || isDoneAll ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Icon className="h-5 w-5" />
                          )}
                        </div>
                        <span className="font-mono text-xs font-extrabold text-[#64748B]">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                        {stageObj.title[lang]}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {note || stageObj.subtitle[lang]}
                      </p>
                    </div>

                    {isCurrent && (
                      <div
                        className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          isDoneAll
                            ? "bg-emerald-500 text-white"
                            : "bg-[#0EA5E9] text-white"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        {t.tracker.currentStageLabel}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Two-Column: Diagnostics Checklist + Direct Service Advisor */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Diagnostics Checklist */}
              <div className="lg:col-span-8 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                      {isAr
                        ? "تقرير الفحص والتشخيص المباشر"
                        : "Live Diagnostics & Inspection Report"}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {isAr
                        ? "نتائج الفحص الفني المسجلة من مهندس الورشة"
                        : "Real-time technical checkpoints logged by your workshop engineer"}
                    </p>
                  </div>
                  <Activity className="h-5 w-5 text-[#0EA5E9]" />
                </div>

                <div className="space-y-3">
                  {(activeBooking.diagnostics || []).map((check) => (
                    <div
                      key={check.label.en}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-4"
                    >
                      <div className="flex items-center gap-3">
                        {check.status === "passed" && (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                        )}
                        {check.status === "in_progress" && (
                          <Loader2 className="h-5 w-5 text-[#0EA5E9] animate-spin shrink-0" />
                        )}
                        {check.status === "pending" && (
                          <CircleDashed className="h-5 w-5 text-[#94A3B8] shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          {check.label[lang]}
                        </span>
                      </div>

                      <span
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap ${
                          check.status === "passed"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : check.status === "in_progress"
                            ? "bg-[#0EA5E9]/15 text-[#0EA5E9]"
                            : "bg-slate-200 dark:bg-[#1E293B] text-[#64748B]"
                        }`}
                      >
                        {check.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Advisor Card */}
              <div className="lg:col-span-4 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                    {isAr
                      ? "تواصل مع مستشار الصيانة"
                      : "Need an Update from Your Advisor?"}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {isAr
                      ? "لديك سؤال حول قطع الغيار أو موعد الاستلام؟ راسل مستشار الصيانة مباشرة بكود التتبع الخاص بك."
                      : "Have a question about parts, software updates, or pickup timing? Message our service desk directly with your tracking code pre-filled."}
                  </p>
                  {activeBooking.description && (
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-3.5">
                      <div className="text-[10px] font-bold uppercase text-[#64748B]">
                        {isAr ? "ملاحظات الطلب" : "Service Request Notes"}
                      </div>
                      <p className="mt-1 text-xs text-[#334155] dark:text-[#CBD5E1]">
                        {activeBooking.description}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppInquiryUrl(
                      isAr
                        ? `مرحباً رالي موتورز جروب، أستفسر عن حالة سيارتي (${activeBooking.vehicleModel}) بكود تتبع: ${activeBooking.trackingCode}`
                        : `Hello Rally Motors Group, I am checking on my ${activeBooking.vehicleModel} (Tracking Code: ${activeBooking.trackingCode}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-emerald-600/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {isAr
                        ? "مراسلة المستشار عبر واتساب"
                        : "WhatsApp Service Advisor"}
                    </span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] hover:border-[#EF4444] hover:text-[#EF4444] px-4 py-3 text-xs font-extrabold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    <Phone className="h-4 w-4" />
                    <span dir="ltr">{CONTACT_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-[#EF4444]/30 bg-[#EF4444]/5 p-6">
            <AlertCircle className="h-6 w-6 shrink-0 text-[#EF4444]" />
            <div>
              <div className="text-sm font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.tracker.notFoundTitle}
              </div>
              <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
                {t.tracker.notFoundDesc}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackCarPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-[#64748B]">
          Loading tracker...
        </div>
      }
    >
      <AdvancedTrackerContent />
    </Suspense>
  );
}
