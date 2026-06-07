import { notFound } from "next/navigation"
import { pasos } from "@/lib/pasos"
import { FullPageChat } from "@/components/espacio-clientes/full-page-chat"

export function generateStaticParams() {
  return pasos.map((p) => ({ paso: p.num }))
}

export async function generateMetadata({ params }: { params: Promise<{ paso: string }> }) {
  const { paso: num } = await params
  const paso = pasos.find((p) => p.num === num)
  return {
    title: paso ? `${paso.title} · ${paso.h3} — Espacio Clientes` : "Espacio Clientes — Germinario Arquitectura",
  }
}

export default async function ChatPasoPage({ params }: { params: Promise<{ paso: string }> }) {
  const { paso: num } = await params
  const paso = pasos.find((p) => p.num === num)
  if (!paso) notFound()

  return <FullPageChat paso={paso} />
}
