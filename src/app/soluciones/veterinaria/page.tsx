import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Veterinaria",
  description: "Autoclaves para clínicas veterinarias y procesos especializados.",
};

export default function VeterinariaPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Solución veterinaria"
      description="La oferta veterinaria de Tuttnauer se desarrollará aquí con categorías, aplicaciones y acompañamiento técnico."
    />
  );
}
