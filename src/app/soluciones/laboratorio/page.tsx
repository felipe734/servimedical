import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Laboratorio",
  description: "Autoclaves y equipos para procesos de laboratorio.",
};

export default function LaboratorioPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Solución de laboratorio"
      description="Esta sección se completará con verticales, horizontales y configuraciones orientadas a laboratorios y procesos controlados."
    />
  );
}
