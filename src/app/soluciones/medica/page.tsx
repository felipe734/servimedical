import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Solución médica",
  description: "Autoclaves para CEYE y esterilización hospitalaria.",
};

export default function SolucionMedicaPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Solución médica"
      description="Esta página se completará con la oferta médica de Tuttnauer y San Qiang para hospitales, clínicas y centrales de esterilización."
    />
  );
}
