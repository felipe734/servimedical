import Link from "next/link";

interface PagePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function PagePlaceholder({
  eyebrow,
  title,
  description,
  ctaHref = "/contacto",
  ctaLabel = "Solicitar información",
}: PagePlaceholderProps) {
  return (
    <section className="bg-gray-bg">
      <div className="mx-auto max-w-container px-4 py-20 lg:py-28">
        <div className="max-w-3xl rounded-[2rem] border border-gray-light bg-white p-8 shadow-soft lg:p-12">
          <p className="font-condensed text-sm uppercase tracking-[0.3em] text-teal-dark">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-heading text-4xl uppercase leading-none text-navy sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-text-secondary">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-teal px-6 py-3.5 font-semibold text-navy transition-colors duration-200 hover:bg-teal-dark"
            >
              {ctaLabel}
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-navy px-6 py-3.5 font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
