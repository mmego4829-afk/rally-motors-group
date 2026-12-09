import { notFound } from "next/navigation";
import { EV_CHARGERS } from "@/data/content";
import { ChargerDetailClient } from "@/components/ProductDetailClients";

export function generateStaticParams() {
  return EV_CHARGERS.map((charger) => ({ id: charger.id }));
}

export default async function EvChargerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const charger = EV_CHARGERS.find((c) => c.id === id);
  if (!charger) notFound();
  return <ChargerDetailClient charger={charger} />;
}
