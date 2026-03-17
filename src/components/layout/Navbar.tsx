"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { BRANDS, MAIN_NAVIGATION, SOLUTIONS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        isScrolled
          ? "border-white/10 bg-navy shadow-lg"
          : "border-transparent bg-navy/90 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-container items-center justify-between px-4 py-4">
        <Logo compact={isScrolled} />

        <nav className="hidden items-center gap-7 lg:flex">
          <LinkItem href="/nosotros" label="Nosotros" pathname={pathname} />
          <MegaMenu
            label="Marcas"
            items={BRANDS.map((brand) => ({
              href: brand.href,
              label: brand.name,
              description: brand.summary,
              accentClassName: brand.accentClassName,
            }))}
          />
          <MegaMenu
            label="Soluciones"
            items={SOLUTIONS.map((solution) => ({
              href: solution.href,
              label: solution.name,
              description: solution.summary,
              accentClassName: "bg-navy",
            }))}
          />
          {MAIN_NAVIGATION.filter((item) => item.href !== "/nosotros").map((item) => (
            <LinkItem
              key={item.href}
              href={item.href}
              label={item.label}
              pathname={pathname}
            />
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/contacto"
            aria-label="Solicitar una cotización"
            className="rounded-full bg-teal px-5 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:bg-teal-dark active:scale-[0.98]"
          >
            Solicitar cotización
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-teal hover:text-teal lg:hidden"
          aria-label={isMobileOpen ? "Cerrar menú principal" : "Abrir menú principal"}
          onClick={() => setIsMobileOpen((current) => !current)}
        >
          <span className="text-xl">{isMobileOpen ? "×" : "☰"}</span>
        </button>
      </div>

      {isMobileOpen ? (
        <div className="border-t border-white/10 bg-navy-dark lg:hidden">
          <div className="mx-auto max-w-container space-y-8 px-4 py-6 text-white">
            <div className="space-y-4">
              <MobileLink href="/nosotros" label="Nosotros" />
              <MobileGroup
                title="Marcas"
                items={BRANDS.map((brand) => ({ href: brand.href, label: brand.name }))}
              />
              <MobileGroup
                title="Soluciones"
                items={SOLUTIONS.map((solution) => ({
                  href: solution.href,
                  label: solution.name,
                }))}
              />
              {MAIN_NAVIGATION
                .filter((item) => item.href !== "/nosotros")
                .map((item) => (
                  <MobileLink key={item.href} href={item.href} label={item.label} />
                ))}
            </div>

            <Link
              href="/contacto"
              aria-label="Solicitar una cotización"
              className="inline-flex w-full items-center justify-center rounded-full bg-teal px-5 py-3 font-semibold text-navy transition-colors hover:bg-teal-dark"
            >
              Solicitar cotización
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

interface LinkItemProps {
  href: string;
  label: string;
  pathname: string;
}

function LinkItem({ href, label, pathname }: LinkItemProps) {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`nav-link text-sm font-medium ${
        isActive ? "text-teal-light" : "text-white"
      }`}
    >
      {label}
    </Link>
  );
}

interface MobileLinkProps {
  href: string;
  label: string;
}

function MobileLink({ href, label }: MobileLinkProps) {
  return (
    <Link href={href} className="block text-base font-medium text-white">
      {label}
    </Link>
  );
}

interface MobileGroupProps {
  title: string;
  items: Array<{ href: string; label: string }>;
}

function MobileGroup({ title, items }: MobileGroupProps) {
  return (
    <details className="group rounded-2xl border border-white/10 px-4 py-3">
      <summary className="cursor-pointer list-none text-base font-medium">
        {title}
      </summary>
      <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm text-white/80">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="block">
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
