import { CONTACT } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="bg-navy text-white">
      <div className="mx-auto flex max-w-container flex-col gap-1 px-4 py-2 text-center text-xs sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:text-right">
        <span>{CONTACT.phone}</span>
        <span className="hidden text-white/40 sm:inline">|</span>
        <a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-teal-light"
          aria-label="Escribir por WhatsApp a ServiMedical"
        >
          WhatsApp: {CONTACT.mobile}
        </a>
        <span className="hidden text-white/40 sm:inline">|</span>
        <a
          href={`mailto:${CONTACT.email}`}
          className="transition-colors hover:text-teal-light"
          aria-label="Enviar correo a ServiMedical"
        >
          {CONTACT.email}
        </a>
      </div>
    </div>
  );
}
