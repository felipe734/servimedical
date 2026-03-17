import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Lavado y desinfección",
  description: "Lavadoras-desinfectadoras para instrumental y endoscopios.",
};

export default function LavadoPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Lavado y desinfección"
      description="La página final incluirá lavadoras de instrumental, equipos para endoscopios y la comparación de líneas por marca."
    />
  );
}
