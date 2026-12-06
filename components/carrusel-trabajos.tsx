'use client'

import { useEffect, useRef, useState } from 'react'
import { trabajos, type Trabajo } from '@/lib/portafolio'
import { TarjetaTrabajo } from '@/components/tarjeta-trabajo'
import { ModalTrabajo } from '@/components/modal-trabajo'

const total = trabajos.length
const paso = 360 / total

export function CarruselTrabajos() {
  const ringRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const estado = useRef({ angulo: 0, destino: null as number | null, velocidad: 0, arrastrando: false, movido: false, ultimoX: 0, girando: true })
  const [medidas, setMedidas] = useState({ ancho: 260, radio: 450 })
  const [girando, setGirando] = useState(true)
  const [abierto, setAbierto] = useState<Trabajo | null>(null)

  useEffect(() => {
    const calcular = () => {
      const movil = window.innerWidth < 640
      const ancho = movil ? 190 : 260
      const radio = Math.round(ancho / 2 / Math.tan(Math.PI / total)) + (movil ? 40 : 80)
      setMedidas({ ancho, radio })
    }
    calcular()
    window.addEventListener('resize', calcular)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      estado.current.girando = false
      setGirando(false)
    }
    return () => window.removeEventListener('resize', calcular)
  }, [])

  useEffect(() => {
    let frame = 0
    const s = estado.current
    const animar = () => {
      if (s.destino !== null) {
        s.angulo += (s.destino - s.angulo) * 0.1
        if (Math.abs(s.destino - s.angulo) < 0.05) {
          s.angulo = s.destino
          s.destino = null
        }
      } else if (!s.arrastrando) {
        if (Math.abs(s.velocidad) > 0.01) {
          s.angulo += s.velocidad
          s.velocidad *= 0.94
        } else if (s.girando && !stageRef.current?.matches(':hover')) {
          s.angulo -= 0.15
        }
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-medidas.radio}px) rotateX(-8deg) rotateY(${s.angulo}deg)`
      }
      frame = requestAnimationFrame(animar)
    }
    frame = requestAnimationFrame(animar)

    const mover = (e: PointerEvent) => {
      if (!s.arrastrando) return
      const dx = e.clientX - s.ultimoX
      if (Math.abs(dx) > 2) s.movido = true
      s.angulo += dx * 0.3
      s.velocidad = dx * 0.3
      s.ultimoX = e.clientX
    }
    const soltar = () => {
      s.arrastrando = false
      setTimeout(() => (s.movido = false), 0)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
    }
  }, [medidas.radio])

  const empezarArrastre = (e: React.PointerEvent) => {
    const s = estado.current
    s.arrastrando = true
    s.movido = false
    s.ultimoX = e.clientX
    s.velocidad = 0
    s.destino = null
  }

  const saltar = (direccion: number) => {
    const s = estado.current
    s.destino = Math.round(s.angulo / paso) * paso + direccion * paso
  }

  const alternarGiro = () => {
    estado.current.girando = !estado.current.girando
    setGirando(estado.current.girando)
  }

  const botonClase =
    'rounded-full border border-cream px-4.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-cream transition-colors hover:bg-cream hover:text-green'

  return (
    <section id="trabajos" aria-labelledby="t-trabajos" className="relative overflow-hidden bg-green pb-16 pt-20 text-cream">
      <div className="flex flex-wrap items-end justify-between gap-4 px-6">
        <h2 id="t-trabajos" className="display text-[clamp(56px,10vw,120px)]">
          Mis
          <br />
          trabajos
        </h2>
        <p className="ml-auto max-w-xs text-pretty text-right text-[15px] opacity-85 xl:absolute xl:bottom-6 xl:right-6 xl:ml-0">
          Arrastra para girar la rueda o toca cualquier tarjeta para ver el trabajo completo.
        </p>
      </div>

      <div
        ref={stageRef}
        onPointerDown={empezarArrastre}
        className="mt-5 flex h-[420px] cursor-grab touch-pan-y items-center justify-center [perspective:1400px] active:cursor-grabbing sm:h-[520px]"
      >
        <div
          ref={ringRef}
          className="relative [transform-style:preserve-3d]"
          style={{ width: medidas.ancho, height: medidas.ancho * 1.3 }}
        >
          {trabajos.map((t, i) => (
            <TarjetaTrabajo
              key={t.titulo}
              trabajo={t}
              indice={i}
              total={total}
              style={{ transform: `rotateY(${i * paso}deg) translateZ(${medidas.radio}px)` }}
              onAbrir={() => {
                if (!estado.current.movido) setAbierto(t)
              }}
            />
          ))}
        </div>
      </div>

      <p className="text-center text-xs uppercase tracking-[0.14em] opacity-70">
        {'← Arrastra · Toca para abrir →'}
      </p>
      <div className="mt-3.5 flex justify-center gap-3">
        <button type="button" onClick={() => saltar(1)} aria-label="Trabajo anterior" className={botonClase}>
          Anterior
        </button>
        <button type="button" onClick={alternarGiro} aria-pressed={!girando} className={botonClase}>
          {girando ? 'Pausar' : 'Girar'}
        </button>
        <button type="button" onClick={() => saltar(-1)} aria-label="Trabajo siguiente" className={botonClase}>
          Siguiente
        </button>
      </div>

      <ModalTrabajo trabajo={abierto} onCerrar={() => setAbierto(null)} />
    </section>
  )
}