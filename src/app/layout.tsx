import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cairo } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rally Motors Group | EV Specialist Hub & Automotive Center — Egypt",
  description:
    "Integrated automotive maintenance center, EV specialist hub (Xiaomi EV, Mercedes EQ, BYD, BMW iX), EV sales showroom, EV chargers & adapters store, and technical training academy in 6th of October City, Egypt.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${jakarta.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B0F19] dark:text-[#F8FAFC] selection:bg-[#0EA5E9]/30 selection:text-[#0EA5E9]">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
