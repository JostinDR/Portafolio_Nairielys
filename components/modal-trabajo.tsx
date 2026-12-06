'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Trabajo } from '@/lib/portafolio'

type Props = {
  trabajo: Trabajo | null
  onCerrar: () => void
}

export function ModalTrabajo({ trabajo, onCerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (trabajo && !dialog.open) dialog.showModal()
    if (!trabajo && dialog.open) dialog.close()
  }, [trabajo])

  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      aria-labelledby="m-titulo"
      className="m-auto w-full max-w-[min(640px,92vw)] overflow-hidden rounded-2xl bg-cream p-0 text-ink backdrop:bg-ink/80"
    >
      {trabajo && (
        <>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-ink text-cream"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {trabajo.imagen && (
            <div className="relative aspect-[16/10] w-full bg-bordo">
              <Image src={trabajo.imagen} alt={trabajo.titulo} fill sizes="640px" className="object-cover" />
            </div>
          )}
          <div className="p-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-bordo">{trabajo.etiqueta}</span>
            <h3 id="m-titulo" className="display mb-3 mt-1.5 text-5xl text-green">
              {trabajo.titulo}
            </h3>
            <p>{trabajo.descripcion}</p>
          </div>
        </>
      )}
    </dialog>
  )
}
