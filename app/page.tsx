import { Hero } from '@/components/hero'
import { CarruselTrabajos } from '@/components/carrusel-trabajos'
import { SobreMi } from '@/components/sobre-mi'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <CarruselTrabajos />
        <SobreMi />
      </main>
    </>
  )
}