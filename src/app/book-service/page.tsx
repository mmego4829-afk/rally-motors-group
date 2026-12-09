"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { SERVICES } from "@/data/content";
import BookingSection from "@/components/BookingSection";

function BookServiceContent() {
  const { lang, createBooking } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );

  useEffect(() => {
    if (serviceParam && SERVICES.some((s) => s.id === serviceParam)) {
      setSelectedServiceId(serviceParam);
    }
  }, [serviceParam]);

  return (
    <BookingSection
      lang={lang}
      selectedServiceId={selectedServiceId}
      onServiceIdChange={setSelectedServiceId}
      onCreateBooking={createBooking}
      onTrackNow={(code) => router.push(`/track-car?code=${encodeURIComponent(code)}`)}
    />
  );
}

export default function BookServicePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-[#64748B]">
          Loading booking form...
        </div>
      }
    >
      <BookServiceContent />
    </Suspense>
  );
}
