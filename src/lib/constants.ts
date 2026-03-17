export interface ContactDetails {
  phone: string;
  mobile: string;
  whatsapp: string;
  email: string;
  emailComercial: string;
  address: string;
  website: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface BrandSummary {
  slug: "tuttnauer" | "san-qiang";
  name: string;
  href: string;
  origin: string;
  summary: string;
  accentClassName: string;
}

export interface SolutionSummary {
  slug:
    | "medica"
    | "baja-temperatura"
    | "lavado"
    | "dental"
    | "laboratorio"
    | "veterinaria"
    | "consumibles";
  name: string;
  href: string;
  summary: string;
  brands: string[];
}

export const CONTACT: ContactDetails = {
  phone: "(601) 211 4014",
  mobile: "319 206 0943",
  whatsapp: "https://wa.me/573192060943",
  email: "info@servimedicalgroup.com",
  emailComercial: "comercial@servimedicalgroup.com",
  address: "Transversal 27 Nº 53C - 47, Bogotá D.C., Colombia",
  website: "www.servimedicalgroup.com",
};

export const MAIN_NAVIGATION: NavItem[] = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/soporte", label: "Soporte" },
  { href: "/recursos", label: "Recursos" },
  { href: "/contacto", label: "Contacto" },
];

export const BRANDS: BrandSummary[] = [
  {
    slug: "tuttnauer",
    name: "Tuttnauer",
    href: "/marcas/tuttnauer",
    origin: "Israel",
    summary: "Autoclaves y soluciones de esterilización con trayectoria global.",
    accentClassName: "bg-navy",
  },
  {
    slug: "san-qiang",
    name: "San Qiang",
    href: "/marcas/san-qiang",
    origin: "China",
    summary: "Fabricante especializado en equipos CSSD y baja temperatura.",
    accentClassName: "bg-teal",
  },
];

export const SOLUTIONS: SolutionSummary[] = [
  {
    slug: "medica",
    name: "Médica",
    href: "/soluciones/medica",
    summary: "Autoclaves para CEYE y centrales de esterilización hospitalaria.",
    brands: ["Tuttnauer", "San Qiang"],
  },
  {
    slug: "baja-temperatura",
    name: "Baja temperatura",
    href: "/soluciones/baja-temperatura",
    summary: "Plasma H2O2, EO y procesos para materiales sensibles al calor.",
    brands: ["Tuttnauer", "San Qiang"],
  },
  {
    slug: "lavado",
    name: "Lavado y desinfección",
    href: "/soluciones/lavado",
    summary: "Lavadoras-desinfectadoras para instrumental y endoscopios.",
    brands: ["Tuttnauer", "San Qiang"],
  },
  {
    slug: "dental",
    name: "Dental",
    href: "/soluciones/dental",
    summary: "Autoclaves de mesa y equipos para consultorios odontológicos.",
    brands: ["Tuttnauer", "San Qiang"],
  },
  {
    slug: "laboratorio",
    name: "Laboratorio",
    href: "/soluciones/laboratorio",
    summary: "Equipos verticales y horizontales para procesos controlados.",
    brands: ["Tuttnauer", "San Qiang"],
  },
  {
    slug: "veterinaria",
    name: "Veterinaria",
    href: "/soluciones/veterinaria",
    summary: "Autoclaves automáticos y manuales para clínicas veterinarias.",
    brands: ["Tuttnauer"],
  },
  {
    slug: "consumibles",
    name: "Consumibles",
    href: "/soluciones/consumibles",
    summary: "Indicadores, pouches y accesorios para trazabilidad y empaque.",
    brands: ["Tuttnauer", "San Qiang"],
  },
];

export const FOOTER_LINKS = {
  marcas: BRANDS.map(({ href, name }) => ({ href, label: name })),
  soluciones: SOLUTIONS.map(({ href, name }) => ({ href, label: name })),
  empresa: [
    { href: "/nosotros", label: "Nosotros" },
    { href: "/soporte", label: "Soporte" },
    { href: "/recursos", label: "Recursos" },
    { href: "/contacto", label: "Contacto" },
  ],
};
