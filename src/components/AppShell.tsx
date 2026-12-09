"use client";

import React from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import CartDrawer from "./CartDrawer";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { lang } = useApp();
  return (
    <div className="relative flex min-h-screen flex-col modern-app-bg text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
      {/* Subtle Fixed Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-32 start-[8%] h-[420px] w-[420px] rounded-full bg-[#0EA5E9]/10 dark:bg-[#0EA5E9]/12 blur-[110px]" />
        <div className="absolute top-[38%] -end-24 h-[380px] w-[380px] rounded-full bg-[#EF4444]/8 dark:bg-[#EF4444]/10 blur-[110px]" />
        <div className="absolute -bottom-32 start-[35%] h-[400px] w-[400px] rounded-full bg-[#38BDF8]/10 dark:bg-[#0284C7]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>

      <FloatingWhatsApp lang={lang} />
      <CartDrawer />
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <ShellInner>{children}</ShellInner>
    </AppProvider>
  );
}
