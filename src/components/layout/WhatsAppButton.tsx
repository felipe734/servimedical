import { CONTACT } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp a ServiMedical"
      className="whatsapp-pulse fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-xl font-bold text-white shadow-lg transition-transform duration-200 hover:scale-105 lg:bottom-8 lg:right-8"
    >
      WA
    </a>
  );
}
