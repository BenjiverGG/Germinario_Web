import { Nav } from "@/components/germinario/nav"
import { Footer } from "@/components/germinario/footer"
import { ClientHero } from "@/components/espacio-clientes/client-hero"
import { ProgressTimeline } from "@/components/espacio-clientes/progress-timeline"
import { Chatbot } from "@/components/espacio-clientes/chatbot"

export const metadata = {
  title: "Espacio Clientes — Germinario Arquitectura",
  description:
    "Seguí el avance de tu proyecto dentro del Método Germinario, paso a paso, y conversá con el estudio en tiempo real.",
}

export default function EspacioClientesPage() {
  return (
    <main className="min-h-screen bg-pistacho">
      <Nav />
      <ClientHero />
      <ProgressTimeline />
      <Footer />
      <Chatbot />
    </main>
  )
}
