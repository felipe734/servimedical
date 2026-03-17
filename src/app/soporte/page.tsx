import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Soporte",
  description: "Servicio técnico, garantías y repuestos para equipos de esterilización.",
};

export default function SoportePage() {
  return (
    <PagePlaceholder
      eyebrow="Soporte"
      title="Servicio técnico y respaldo posventa"
      description="Aquí quedará la información detallada sobre mantenimiento, garantías, repuestos originales y acompañamiento técnico de ServiMedical."
    />
  );
}
