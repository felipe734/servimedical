import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Recursos",
  description: "Blog, guías y fichas técnicas de esterilización para Colombia.",
};

export default function RecursosPage() {
  return (
    <PagePlaceholder
      eyebrow="Recursos"
      title="Guías, fichas técnicas y contenido especializado"
      description="La sección de recursos se completará en una fase posterior con artículos, materiales descargables y contenido técnico de apoyo comercial."
    />
  );
}
