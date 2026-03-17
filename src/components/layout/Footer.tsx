import Link from "next/link";

import { CONTACT, FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-container gap-10 px-4 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-4">
          <div>
            <p className="font-heading text-3xl uppercase tracking-[0.14em]">
              ServiMedical
            </p>
            <p className="font-condensed text-sm uppercase tracking-[0.25em] text-teal-light">
              Group SAS
            </p>
          </div>
          <p className="max-w-sm text-sm leading-6 text-white/80">
            Especialistas en importación, comercialización y servicio técnico
            de equipos de esterilización hospitalaria en Colombia.
          </p>
          <div className="space-y-2 text-sm text-white/80">
            <p>{CONTACT.address}</p>
            <p>{CONTACT.phone}</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="block transition-colors hover:text-teal-light"
              aria-label="Enviar correo a ServiMedical"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>

        <FooterColumn title="Marcas" links={FOOTER_LINKS.marcas} />
        <FooterColumn title="Soluciones" links={FOOTER_LINKS.soluciones} />
        <FooterColumn title="Empresa" links={FOOTER_LINKS.empresa} />
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-container flex-col gap-3 px-4 py-5 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© 2026 ServiMedical Group SAS. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/contacto" className="transition-colors hover:text-teal-light">
              Política de privacidad
            </Link>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-teal-light"
              aria-label="Abrir chat de WhatsApp"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  title: string;
  links: Array<{ href: string; label: string }>;
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h2 className="font-condensed text-sm uppercase tracking-[0.28em] text-teal-light">
        {title}
      </h2>
      <ul className="mt-4 space-y-3 text-sm text-white/80">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
