import { notFound } from "next/navigation";
import { EV_CARS } from "@/data/content";
import { CarDetailClient } from "@/components/ProductDetailClients";

export function generateStaticParams() {
  return EV_CARS.map((car) => ({ id: car.id }));
}

export default async function ElectricCarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = EV_CARS.find((c) => c.id === id);
  if (!car) notFound();
  return <CarDetailClient car={car} />;
}
