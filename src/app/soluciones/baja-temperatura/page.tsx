import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Baja temperatura",
  description: "Plasma H2O2 y tecnologías de esterilización a baja temperatura.",
};

export default function BajaTemperaturaPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Baja temperatura"
      description="Aquí se desplegarán los equipos de plasma H2O2, EO y demás soluciones para materiales sensibles al calor."
    />
  );
}
