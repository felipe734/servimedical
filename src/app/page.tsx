import type { Metadata } from "next";
import Link from "next/link";

import { BRANDS, CONTACT, SOLUTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Distribuidor autorizado de Tuttnauer y San Qiang en Colombia, con servicio técnico especializado en esterilización.",
};

export default function HomePage() {
  return (
    <div className="bg-white">
      <section className="bg-hero-overlay">
        <div className="mx-auto grid max-w-container gap-10 px-4 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-28">
          <div className="max-w-3xl text-white">
            <p className="font-condensed text-sm uppercase tracking-[0.35em] text-teal-light">
              Especialistas en esterilización
            </p>
            <h1 className="mt-5 font-heading text-5xl uppercase leading-none sm:text-6xl">
              Equipos de clase mundial para hospitales, clínicas y laboratorios
              en Colombia
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
              Dejamos lista la base del nuevo sitio de ServiMedical para crecer
              desde aquí con marcas, soluciones y contenido institucional.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/soluciones"
                className="inline-flex items-center justify-center rounded-full bg-teal px-6 py-3.5 font-semibold text-navy transition-all duration-200 hover:bg-teal-dark active:scale-[0.98]"
              >
                Ver soluciones
              </Link>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-navy"
              >
                Contactar asesor
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 text-white backdrop-blur">
            <p className="font-condensed text-sm uppercase tracking-[0.28em] text-teal-light">
              Estructura inicial
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <StatCard value="+25" label="Años de experiencia" />
              <StatCard value="2" label="Marcas representadas" />
              <StatCard value="100%" label="Soporte propio" />
              <StatCard value="CO" label="Cobertura nacional" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-container px-4 py-16">
          <div className="max-w-2xl">
            <p className="font-condensed text-sm uppercase tracking-[0.3em] text-teal-dark">
              Navegación preparada
            </p>
            <h2 className="mt-4 font-heading text-4xl uppercase text-navy">
              Marcas y soluciones ya quedaron conectadas al layout global
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-gray-light bg-white p-6 shadow-soft">
              <h3 className="font-heading text-2xl uppercase text-navy">
                Marcas
              </h3>
              <div className="mt-5 space-y-4">
                {BRANDS.map((brand) => (
                  <div
                    key={brand.slug}
                    className="rounded-2xl border border-gray-light bg-gray-bg p-4"
                  >
                    <p className="font-condensed text-sm uppercase tracking-[0.2em] text-navy">
                      {brand.name}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {brand.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-gray-light bg-white p-6 shadow-soft">
              <h3 className="font-heading text-2xl uppercase text-navy">
                Soluciones
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {SOLUTIONS.slice(0, 6).map((solution) => (
                  <div
                    key={solution.slug}
                    className="rounded-2xl border border-gray-light bg-gray-bg p-4"
                  >
                    <p className="font-condensed text-sm uppercase tracking-[0.2em] text-navy">
                      {solution.name}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">
                      {solution.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface StatCardProps {
  value: string;
  label: string;
}

function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
      <p className="font-heading text-4xl uppercase text-white">{value}</p>
      <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/75">
        {label}
      </p>
    </div>
  );
}
