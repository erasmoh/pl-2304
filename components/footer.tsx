import Link from "next/link";

type FooterLink = { label: string; href: string };
type FooterSection = { title: string; links: FooterLink[] };

const SECTIONS: FooterSection[] = [
  {
    title: "Explorar",
    links: [
      { label: "Propiedades en venta", href: "/#listings" },
      { label: "Propiedades en arriendo", href: "/#listings" },
      { label: "Ciudades destacadas", href: "/#listings" },
    ],
  },
  {
    title: "Soporte",
    links: [
      { label: "Centro de ayuda", href: "/" },
      { label: "Agendar una visita", href: "/" },
      { label: "Contactar a un asesor", href: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Términos y condiciones", href: "/" },
      { label: "Política de privacidad", href: "/" },
      { label: "Política de cookies", href: "/" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#121F3D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Platzi Homes — Inicio"
              className="flex items-baseline text-xl font-bold tracking-tight"
            >
              <span className="text-white">Platzi</span>
              <span className="ml-1 text-[#98CA3F]">Homes</span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Encuentra tu próximo hogar o inversión. Demo minimalista inspirada
              en Airbnb, con los colores clásicos de Platzi.
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-3 md:max-w-2xl">
            {SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-[#98CA3F]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Platzi Homes · Demo sin persistencia.</p>
          <p>Hecho con Next.js y Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
