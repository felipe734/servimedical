import type { Metadata } from "next";

import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacte a ServiMedical Group SAS por correo, teléfono o WhatsApp.",
};

export default function ContactoPage() {
  return (
    <section className="bg-gray-bg">
      <div className="mx-auto grid max-w-container gap-6 px-4 py-20 lg:grid-cols-2 lg:py-28">
        <div className="rounded-[2rem] border border-gray-light bg-white p-8 shadow-soft">
          <p className="font-condensed text-sm uppercase tracking-[0.3em] text-teal-dark">
            Contacto
          </p>
          <h1 className="mt-4 font-heading text-4xl uppercase text-navy">
            Hable con un asesor especializado
          </h1>
          <p className="mt-6 text-lg leading-8 text-text-secondary">
            Dejamos una base inicial de contacto mientras construimos el
            formulario y el mapa de la fase siguiente.
          </p>
        </div>

        <div className="rounded-[2rem] border border-gray-light bg-white p-8 shadow-soft">
          <div className="space-y-4 text-text-secondary">
            <p>
              <span className="font-semibold text-navy">Teléfono:</span>{" "}
              {CONTACT.phone}
            </p>
            <p>
              <span className="font-semibold text-navy">WhatsApp:</span>{" "}
              {CONTACT.mobile}
            </p>
            <p>
              <span className="font-semibold text-navy">Correo:</span>{" "}
              {CONTACT.email}
            </p>
            <p>
              <span className="font-semibold text-navy">Dirección:</span>{" "}
              {CONTACT.address}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:opacity-90"
            >
              Abrir WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center justify-center rounded-full border border-navy px-6 py-3.5 font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
            >
              Enviar correo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
