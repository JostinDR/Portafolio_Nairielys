import Image from 'next/image'
import { perfil } from '@/lib/portafolio'

export function Hero() {
  return (
    <header className="relative flex min-h-svh flex-col overflow-hidden bg-bordo text-cream">
      <div className="relative z-30 flex items-center justify-between px-6 py-5 text-xs font-medium uppercase tracking-[0.14em]">
        <span>
          {perfil.nombre} {perfil.apellido}
          <br />
          {perfil.grupo}
        </span>
        <nav aria-label="Secciones" className="hidden gap-5 sm:flex">
          <a href="#trabajos" className="opacity-80 hover:opacity-100">Trabajos</a>
          <a href="#sobre-mi" className="opacity-80 hover:opacity-100">Sobre mí</a>
          <a href="#contacto" className="opacity-80 hover:opacity-100">Contacto</a>
        </nav>
      </div>

      <div
        aria-hidden="true"
        className="display pointer-events-none absolute inset-x-0 top-[12%] z-10 select-none whitespace-nowrap text-center text-[clamp(90px,24vw,360px)] opacity-95 animate-rise"
      >
        Portafolio
      </div>

      <div className="absolute bottom-[18%] left-1/2 z-20 aspect-[3/4] h-[62%] -translate-x-1/2 sm:bottom-0 sm:h-[82%]">
        <div className="relative h-full w-full animate-fade-up [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)]">
          <Image
            src={perfil.retrato}
            alt={`Retrato de ${perfil.nombre} ${perfil.apellido}`}
            fill
            priority
            sizes="(max-width: 640px) 80vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="relative z-30 mt-auto flex flex-wrap items-end justify-between gap-6 p-6">
        <div>
          <p className="text-xl font-light italic">Hola, soy</p>
          <h1 className="display text-[clamp(52px,9vw,110px)]">
            {perfil.nombre}
            <br />
            {perfil.apellido}
          </h1>
          <span className="mt-2.5 inline-block bg-green px-2.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">
            {perfil.rol}
          </span>
        </div>

        <dl className="flex w-full justify-between gap-3.5 sm:w-auto sm:flex-col sm:text-right">
          {perfil.datos.map((d) => (
            <div
              key={d.etiqueta}
              className="flex flex-col items-start gap-0.5 border-t border-border pt-2.5 sm:flex-row sm:items-baseline sm:justify-end sm:gap-2.5"
            >
              <dd className="display order-first text-4xl">{d.valor}</dd>
              <dt className="max-w-24 text-left text-[11px] uppercase leading-snug tracking-[0.14em]">
                {d.etiqueta}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}
