import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Tuttnauer",
  description: "Marca Tuttnauer en Colombia con ServiMedical Group SAS.",
};

export default function TuttnauerPage() {
  return (
    <PagePlaceholder
      eyebrow="Marcas"
      title="Tuttnauer"
      description="Aquí se desarrollará la página de marca con líneas médicas, baja temperatura, lavado, dental, laboratorio, veterinaria y consumibles."
    />
  );
}
