import { notFound } from "next/navigation";
import { EV_ACCESSORIES } from "@/data/content";
import { AccessoryDetailClient } from "@/components/ProductDetailClients";

export function generateStaticParams() {
  return EV_ACCESSORIES.map((item) => ({ id: item.id }));
}

export default async function EvAccessoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = EV_ACCESSORIES.find((a) => a.id === id);
  if (!item) notFound();
  return <AccessoryDetailClient item={item} />;
}
