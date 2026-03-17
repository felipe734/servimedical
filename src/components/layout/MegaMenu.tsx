import Link from "next/link";

interface MegaMenuItem {
  href: string;
  label: string;
  description?: string;
  accentClassName?: string;
}

interface MegaMenuProps {
  label: string;
  items: MegaMenuItem[];
}

export function MegaMenu({ label, items }: MegaMenuProps) {
  return (
    <div className="group relative hidden lg:block">
      <button
        type="button"
        className="flex items-center gap-2 py-3 text-sm font-medium text-white transition-colors hover:text-teal-light"
        aria-label={`Abrir menú de ${label}`}
      >
        {label}
        <span className="text-xs">▾</span>
      </button>

      <div className="pointer-events-none absolute left-0 top-full z-30 w-[26rem] translate-y-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
        <div className="rounded-3xl border border-white/10 bg-white p-4 shadow-soft">
          <div className="grid gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-start gap-3 rounded-2xl border border-gray-light p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal hover:bg-gray-bg"
              >
                <span
                  className={`mt-1 h-10 w-10 shrink-0 rounded-full ${
                    item.accentClassName ?? "bg-navy"
                  }`}
                />
                <span className="space-y-1">
                  <span className="block font-condensed text-sm uppercase tracking-[0.2em] text-navy">
                    {item.label}
                  </span>
                  {item.description ? (
                    <span className="block text-sm leading-6 text-text-secondary">
                      {item.description}
                    </span>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
