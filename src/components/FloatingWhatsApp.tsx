"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { Language } from "@/types";
import { CONTACT_INFO, UI_TEXT } from "@/data/content";

interface FloatingWhatsAppProps {
  lang: Language;
}

export default function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const t = UI_TEXT[lang];

  return (
    <a
      href={CONTACT_INFO.whatsappGeneralUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWaTooltip}
      title={t.floatingWaTooltip}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 px-4 py-3.5 text-white shadow-2xl shadow-emerald-500/40 transition-all hover:scale-105"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
        {t.floatingWaTooltip}
      </span>
    </a>
  );
}
