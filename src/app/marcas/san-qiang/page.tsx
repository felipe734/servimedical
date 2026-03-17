import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "San Qiang",
  description: "Marca San Qiang en Colombia con ServiMedical Group SAS.",
};

export default function SanQiangPage() {
  return (
    <PagePlaceholder
      eyebrow="Marcas"
      title="San Qiang"
      description="Esta página se completará con las líneas médicas, baja temperatura, lavado, dental, laboratorio y consumibles de San Qiang."
    />
  );
}
