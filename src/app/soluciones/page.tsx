import type { Metadata } from "next";
import Link from "next/link";

import { SOLUTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Soluciones",
  description: "Vista general de las soluciones de esterilización de ServiMedical.",
};

export default function SolucionesPage() {
  return (
    <section className="bg-gray-bg">
      <div className="mx-auto max-w-container px-4 py-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="font-condensed text-sm uppercase tracking-[0.3em] text-teal-dark">
            Soluciones
          </p>
          <h1 className="mt-4 font-heading text-4xl uppercase text-navy sm:text-5xl">
            Líneas listas para desarrollo por necesidad
          </h1>
          <p className="mt-6 text-lg leading-8 text-text-secondary">
            Esta vista general queda disponible desde ahora para sostener la
            navegación. El contenido de cada solución se profundizará en la
            siguiente fase.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SOLUTIONS.map((solution) => (
            <Link
              key={solution.slug}
              href={solution.href}
              className="rounded-[1.75rem] border border-gray-light bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-teal"
            >
              <p className="font-heading text-2xl uppercase text-navy">
                {solution.name}
              </p>
              <p className="mt-4 text-sm leading-6 text-text-secondary">
                {solution.summary}
              </p>
              <p className="mt-4 font-condensed text-sm uppercase tracking-[0.18em] text-teal-dark">
                {solution.brands.join(" | ")}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
