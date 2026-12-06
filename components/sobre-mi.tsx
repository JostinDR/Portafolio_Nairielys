import { perfil } from '@/lib/portafolio'

export function SobreMi() {
  return (
    <section id="sobre-mi" aria-labelledby="t-sobre" className="bg-cream px-6 pb-8 pt-20 text-ink">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <h2 id="t-sobre" className="display !leading-[1.05] text-[clamp(48px,8vw,96px)] text-bordo">
          Sobre
          <br />
          mí
        </h2>
        <div className="md:self-end">
          <p className="max-w-xl text-pretty text-lg">{perfil.sobreMi}</p>
          <ul aria-label="Materias" className="mt-5 flex flex-wrap gap-2.5">
            {perfil.materias.map((m) => (
              <li key={m} className="rounded-full border-[1.5px] border-green px-4 py-2 text-sm font-medium text-green">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <small
        id="contacto"
        className="mt-16 flex flex-wrap justify-between gap-2.5 border-t border-green/30 pt-5 text-xs uppercase tracking-[0.12em]"
      >
        <a href={`mailto:${perfil.correo}`} className="transition-colors hover:text-bordo">
          {perfil.correo}
        </a>
        <span>
          © 2026 {perfil.nombre} {perfil.apellido}
        </span>
      </small>
    </section>
  )
}