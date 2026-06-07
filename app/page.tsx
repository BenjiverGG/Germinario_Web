import { Nav } from "@/components/germinario/nav"
import { Hero } from "@/components/germinario/hero"
import { About } from "@/components/germinario/about"
import { Method } from "@/components/germinario/method"
import { Hipotesis } from "@/components/germinario/hipotesis"
import { Proyectos } from "@/components/germinario/proyectos"
import { Contacto } from "@/components/germinario/contacto"
import { Footer } from "@/components/germinario/footer"

export default function Page() {
  return (
    <main className="bg-pistacho font-sans font-light text-verde-oscuro">
      <Nav />
      <Hero />
      <About />
      <Method />
      <Hipotesis />
      <Proyectos />
      <Contacto />
      <Footer />
    </main>
  )
}
