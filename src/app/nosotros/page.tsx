import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Historia y trayectoria de ServiMedical Group SAS en Colombia.",
};

export default function NosotrosPage() {
  return (
    <PagePlaceholder
      eyebrow="Nosotros"
      title="Trayectoria, equipo y respaldo técnico"
      description="Esta página quedará desarrollada en la siguiente fase con historia corporativa, valores, experiencia y perfil institucional de ServiMedical."
    />
  );
}
