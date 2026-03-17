import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Consumibles",
  description: "Indicadores, pouches y accesorios para esterilización.",
};

export default function ConsumiblesPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Consumibles y accesorios"
      description="Esta página alojará indicadores biológicos, químicos, pouches, cintas y otros consumibles de las marcas representadas."
    />
  );
}
