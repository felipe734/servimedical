import Link from "next/link";

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Ir al inicio de ServiMedical Group"
      className={`inline-flex items-center gap-3 ${className}`.trim()}
    >
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10">
        <span className="absolute left-[7px] h-7 w-7 rounded-full border-[5px] border-transparent border-l-teal border-t-teal" />
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-2xl font-bold uppercase tracking-[0.12em] text-white">
          ServiMedical
        </span>
        {!compact ? (
          <span className="font-condensed text-xs uppercase tracking-[0.35em] text-teal-light">
            Group SAS
          </span>
        ) : null}
      </span>
    </Link>
  );
}
