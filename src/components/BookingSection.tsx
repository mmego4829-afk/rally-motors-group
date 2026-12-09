"use client";

import React, { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Send,
  X,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { BookingRecord, BranchId, Language } from "@/types";
import { BRANCHES, CONTACT_INFO, SERVICES, UI_TEXT } from "@/data/content";

interface BookingSectionProps {
  lang: Language;
  selectedServiceId: string;
  onServiceIdChange: (serviceId: string) => void;
  onCreateBooking: (
    data: Omit<BookingRecord, "id" | "trackingCode" | "stage" | "createdAt">
  ) => BookingRecord;
  onTrackNow: (trackingCode: string) => void;
}

export default function BookingSection({
  lang,
  selectedServiceId,
  onServiceIdChange,
  onCreateBooking,
  onTrackNow,
}: BookingSectionProps) {
  const t = UI_TEXT[lang];
  const isRtl = lang === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [mileage, setMileage] = useState("");
  const [branch, setBranch] = useState<BranchId>("october-main");
  const [preferredDate, setPreferredDate] = useState("");
  const [description, setDescription] = useState("");
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setPreferredDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!selectedServiceId && SERVICES.length > 0) {
      onServiceIdChange(SERVICES[0].id);
    }
  }, [selectedServiceId, onServiceIdChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = onCreateBooking({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      vehicleModel: vehicleModel.trim(),
      vehicleColor: vehicleColor.trim() || "—",
      mileage: mileage.trim() || "—",
      branch,
      serviceId: selectedServiceId || SERVICES[0].id,
      preferredDate,
      description: description.trim(),
    });
    setConfirmedBooking(created);

    // Clear form fields for next submission
    setFullName("");
    setPhone("");
    setEmail("");
    setVehicleModel("");
    setVehicleColor("");
    setMileage("");
    setDescription("");
  };

  const inputBase =
    "w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/20 transition-colors";

  const labelBase =
    "block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5";

  return (
    <section
      id="book-service"
      className="py-20 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-2.5 mb-10">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#EF4444]">
            {t.booking.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {t.booking.title}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelBase} htmlFor="rmg-fullName">
                  {t.booking.fullName} *
                </label>
                <input
                  id="rmg-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.booking.fullNamePlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-phone">
                  {t.booking.phone} *
                </label>
                <input
                  id="rmg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.booking.phonePlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-email">
                  {t.booking.email} *
                </label>
                <input
                  id="rmg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.booking.emailPlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-vehicleModel">
                  {t.booking.vehicleModel} *
                </label>
                <input
                  id="rmg-vehicleModel"
                  type="text"
                  required
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder={t.booking.vehicleModelPlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-vehicleColor">
                  {t.booking.vehicleColor}
                </label>
                <input
                  id="rmg-vehicleColor"
                  type="text"
                  value={vehicleColor}
                  onChange={(e) => setVehicleColor(e.target.value)}
                  placeholder={t.booking.vehicleColorPlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-mileage">
                  {t.booking.mileage}
                </label>
                <input
                  id="rmg-mileage"
                  type="text"
                  inputMode="numeric"
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  placeholder={t.booking.mileagePlaceholder}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-branch">
                  {t.booking.branch} *
                </label>
                <select
                  id="rmg-branch"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value as BranchId)}
                  className={inputBase}
                >
                  {(Object.keys(BRANCHES) as BranchId[]).map((branchKey) => (
                    <option key={branchKey} value={branchKey}>
                      {BRANCHES[branchKey][lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelBase} htmlFor="rmg-serviceType">
                  {t.booking.serviceType} *
                </label>
                <select
                  id="rmg-serviceType"
                  value={selectedServiceId}
                  onChange={(e) => onServiceIdChange(e.target.value)}
                  className={inputBase}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.title[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelBase} htmlFor="rmg-date">
                {t.booking.preferredDate} *
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute top-1/2 end-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  id="rmg-date"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className={inputBase}
                />
              </div>
            </div>

            <div>
              <label className={labelBase} htmlFor="rmg-description">
                {t.booking.description}
              </label>
              <textarea
                id="rmg-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.booking.descriptionPlaceholder}
                className={inputBase}
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#EF4444]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>{t.booking.submitBtn}</span>
            </button>
          </form>

          {/* Right Side Info Panel */}
          <div className="lg:col-span-4 space-y-5">
            {/* Quick Contact Card */}
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.booking.quickContactTitle}
              </h3>
              <div className="space-y-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-3 hover:border-[#0EA5E9] transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]" dir="ltr">
                    {CONTACT_INFO.phone}
                  </div>
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B0F19] p-3 hover:border-[#0EA5E9] transition-colors"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] break-all">
                    {CONTACT_INFO.email}
                  </div>
                </a>
              </div>
            </div>

            {/* Why Choose Rally Motors */}
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-6 shadow-sm space-y-3.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0EA5E9]" />
                <h3 className="text-base font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.booking.whyTitle}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {t.booking.whyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Red-Accented 24/7 Emergency Service Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#EF4444]/40 bg-gradient-to-br from-[#EF4444]/15 via-[#EF4444]/5 to-transparent dark:from-[#EF4444]/20 dark:via-[#131A2A] dark:to-[#131A2A] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-[#EF4444]">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="text-base font-extrabold">
                    {t.booking.emergencyTitle}
                  </h3>
                </div>
                <span className="rounded-full bg-[#EF4444] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                  {t.booking.emergencyBadge}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t.booking.emergencyDesc}
              </p>
              <a
                href={CONTACT_INFO.phoneHref}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#EF4444]/25 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>
                  {t.booking.emergencyCall} · {CONTACT_INFO.phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {confirmedBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#131A2A] p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              aria-label={t.booking.modalCloseBtn}
              className="absolute top-4 end-4 rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 mb-4">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h3 className="text-center text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              {t.booking.modalTitle}
            </h3>
            <p className="mt-2 text-center text-sm text-[#475569] dark:text-[#94A3B8]">
              {t.booking.modalSubtitle}
            </p>

            <div className="mt-5 rounded-2xl border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 p-4 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                {t.booking.modalCodeLabel}
              </div>
              <div className="mt-1 font-mono text-3xl font-extrabold tracking-widest text-[#0F172A] dark:text-white">
                {confirmedBooking.trackingCode}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                {confirmedBooking.vehicleModel} ·{" "}
                {BRANCHES[confirmedBooking.branch][lang]}
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  const code = confirmedBooking.trackingCode;
                  setConfirmedBooking(null);
                  onTrackNow(code);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#0EA5E9]/25 cursor-pointer"
              >
                <span>{t.booking.modalTrackBtn}</span>
                <DirectionalArrow className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] px-5 py-3 text-sm font-bold text-[#475569] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer"
              >
                {t.booking.modalCloseBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
