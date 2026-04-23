export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(18,31,61,0.65) 0%, rgba(18,31,61,0.35) 55%, rgba(18,31,61,0.15) 100%), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#98CA3F]"
            />
            Venta y arriendo en ciudades destacadas
          </span>
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Encuentra tu próximo hogar,{" "}
            <span className="text-[#98CA3F]">a tu manera</span>.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            Explora casas y departamentos seleccionados, con detalles claros y
            un proceso simple para agendar tu visita.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#listings"
              className="inline-flex items-center justify-center rounded-full bg-[#98CA3F] px-6 py-3 text-sm font-semibold text-[#121F3D] shadow-sm transition-colors hover:bg-[#86b634] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98CA3F]"
            >
              Ver propiedades
            </a>
            <a
              href="#listings"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Cómo funciona
            </a>
          </div>
        </div>
      </section>

      <section
        id="listings"
        aria-labelledby="listings-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-2">
          <h2
            id="listings-heading"
            className="text-2xl font-bold tracking-tight text-[#121F3D] sm:text-3xl"
          >
            Propiedades disponibles
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-[#717171] sm:text-base">
            Selección curada de casas y departamentos en venta y arriendo. Muy
            pronto encontrarás aquí el listado completo.
          </p>
        </div>
      </section>
    </main>
  );
}
