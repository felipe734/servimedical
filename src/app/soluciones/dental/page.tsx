import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Dental",
  description: "Autoclaves de mesa y soluciones de esterilización para odontología.",
};

export default function DentalPage() {
  return (
    <PagePlaceholder
      eyebrow="Soluciones"
      title="Solución dental"
      description="Aquí quedará el detalle de autoclaves de mesa, lavadoras y categorías orientadas a consultorios odontológicos."
    />
  );
}
