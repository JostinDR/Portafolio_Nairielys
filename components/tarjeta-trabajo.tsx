import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import type { Tema, Trabajo } from '@/lib/portafolio'

const temas: Record<Tema, string> = {
  bordo: 'bg-bordo text-cream',
  cream: 'bg-cream text-ink',
  ink: 'bg-ink text-cream',
}

type Props = {
  trabajo: Trabajo
  indice: number
  total: number
  style: CSSProperties
  onAbrir: () => void
}

export function TarjetaTrabajo({ trabajo, indice, total, style, onAbrir }: Props) {
  const numero = (n: number) => String(n).padStart(2, '0')

  return (
    <button
      type="button"
      onClick={onAbrir}
      style={style}
      aria-label={`Abrir trabajo: ${trabajo.titulo}`}
      className={cn(
        'absolute inset-0 flex flex-col overflow-hidden rounded-lg text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] [backface-visibility:hidden] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-cream',
        temas[trabajo.tema],
      )}
    >
      <div className="flex justify-between px-3.5 py-3 text-[10px] font-medium uppercase tracking-[0.14em]">
        <span>
          {numero(indice + 1)}/{numero(total)}
        </span>
        <span>{trabajo.etiqueta}</span>
      </div>

      {trabajo.imagen ? (
        <div className="relative min-h-0 flex-1">
          <Image src={trabajo.imagen} alt="" fill draggable={false} sizes="260px" className="object-cover" />
        </div>
      ) : (
        <div className="display flex flex-1 items-end overflow-hidden px-3.5 text-[54px] leading-[0.85] sm:text-7xl">
          {trabajo.textoGrande}
        </div>
      )}

      <div className="display px-3.5 pb-4 pt-3 text-center text-3xl leading-[0.95]">{trabajo.titulo}</div>
    </button>
  )
}