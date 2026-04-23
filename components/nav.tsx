import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#EBEBEB] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Platzi Homes — Inicio"
          className="group flex items-center gap-3"
        >
          <span className="flex items-baseline text-xl font-bold tracking-tight sm:text-2xl">
            <span className="text-[#121F3D]">Platzi</span>
            <span className="ml-1 text-[#98CA3F] transition-colors group-hover:text-[#86b634]">
              Homes
            </span>
          </span>
          <span className="hidden items-center gap-1.5 rounded-full bg-[#F7F7F7] px-2.5 py-1 text-xs font-medium text-[#717171] sm:inline-flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#98CA3F]"
            />
            Venta y arriendo
          </span>
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-1">
          <Link
            href="/#listings"
            className="rounded-full px-3 py-2 text-sm font-medium text-[#121F3D] transition-colors hover:bg-[#F7F7F7] sm:px-4"
          >
            Explorar
          </Link>
        </nav>
      </div>
    </header>
  );
}
