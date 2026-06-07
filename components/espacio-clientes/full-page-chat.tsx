"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"
import type { Step } from "@/lib/pasos"

interface ChatMessage {
  from: "bot" | "user"
  text: string
}

const quickReplies = [
  "Reprogramar este encuentro",
  "Tengo una duda sobre este paso",
  "Dejar un mensaje para el arquitecto",
]

// Punto de integración con n8n: cada paso puede apuntar a su propio webhook
// (workflow distinto por encuentro). Mientras no haya URL configurada, se usa
// la respuesta simulada de getFallbackReply.
const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL ?? ""

async function fetchBotReply(message: string, paso: Step): Promise<string> {
  if (N8N_WEBHOOK_URL) {
    const res = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, paso: paso.num, status: paso.status }),
    })
    const data = await res.json()
    return data.reply ?? data.message ?? getFallbackReply(message, paso)
  }
  return getFallbackReply(message, paso)
}

function getFallbackReply(input: string, paso: Step): string {
  const t = input.toLowerCase()
  if (t.includes("reprogram") || t.includes("agendar") || t.includes("reunión") || t.includes("encuentro") || t.includes("fecha")) {
    return paso.fecha
      ? `Con gusto reprogramamos tu ${paso.title} (hoy agendado para ${paso.fecha}). ¿Qué día y horario te quedan más cómodos? Te confirmamos la nueva fecha en el día.`
      : `Para coordinar la fecha de tu ${paso.title} primero necesitamos cerrar el paso anterior. En cuanto se habilite te proponemos opciones de agenda. ¿Querés que te avisemos apenas esté disponible?`
  }
  if (t.includes("entregable") || t.includes("duda") || t.includes("entrega") || t.includes("plano") || t.includes("propuesta")) {
    return `Buena pregunta sobre "${paso.h3}". ${paso.p} ¿Querés que profundicemos en algún punto en particular?`
  }
  if (t.includes("arquitecto") || t.includes("mensaje") || t.includes("hablar")) {
    return "Dejame tu mensaje y se lo hago llegar al arquitecto directamente. Te responde personalmente dentro de las próximas 24 hs hábiles. ¿Qué te gustaría contarle?"
  }
  return `Gracias por escribir. Tomo nota y te acompañamos en lo que necesites sobre "${paso.h3}". ¿Querés reprogramar este encuentro, resolver una duda puntual o dejar un mensaje para el arquitecto?`
}

function getWelcomeMessage(paso: Step): string {
  if (paso.status === "completado") {
    return `¡Hola! Este fue tu ${paso.title.toLowerCase()}, donde trabajamos "${paso.h3.toLowerCase()}". Ya quedó procesado, pero si querés repasar algo de lo que charlamos o coordinar el siguiente paso, estoy para ayudarte.`
  }
  if (paso.status === "activo") {
    const fechaInfo = paso.fecha ? ` Tenemos agendado este encuentro para el ${paso.fecha}.` : ""
    return `¡Hola! Estamos en pleno ${paso.title.toLowerCase()}, enfocados en "${paso.h3.toLowerCase()}".${fechaInfo} ¿Querés agendar, resolver una duda o dejar un mensaje para el estudio?`
  }
  return `¡Hola! Este encuentro todavía no se desbloqueó — ${paso.desbloqueo ?? "estamos coordinando la agenda con el estudio"}. Mientras tanto, contame si tenés alguna pregunta sobre "${paso.h3.toLowerCase()}" y la dejamos lista para cuando se active.`
}

export function FullPageChat({ paso }: { paso: Step }) {
  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([{ from: "bot", text: getWelcomeMessage(paso) }])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || sending) return
    setMessages((prev) => [...prev, { from: "user", text: trimmed }])
    setInput("")
    setSending(true)
    try {
      const reply = await fetchBotReply(trimmed, paso)
      setMessages((prev) => [...prev, { from: "bot", text: reply }])
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="flex h-dvh flex-col bg-pistacho">
      {/* Header */}
      <header className="flex items-center gap-4 bg-verde px-5 py-4 md:px-8">
        <Link
          href="/espacio-clientes"
          aria-label="Volver al Espacio Clientes"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-hueso transition-colors hover:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ocre font-serif text-base text-white">
          G
        </span>
        <div className="flex flex-col">
          <span className="font-serif text-base font-light leading-tight text-hueso">
            {paso.title} · {paso.h3}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-pistacho/80">
            <span className="h-1.5 w-1.5 rounded-full bg-pistacho" />
            Asistente de Germinario Arquitectura
          </span>
        </div>
      </header>

      {/* Mensajes */}
      <div ref={scrollRef} className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-3 overflow-y-auto px-5 py-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] leading-[1.6] ${
                m.from === "user" ? "rounded-br-sm bg-ocre text-white" : "rounded-bl-sm bg-white text-verde-oscuro shadow-sm"
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}

        {messages.length === 1 && (
          <div className="flex flex-col gap-2 pt-1">
            {quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="self-start rounded-full border border-verde/20 bg-white/60 px-4 py-2 text-left text-[13px] text-verde-oscuro transition-colors hover:bg-white"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {sending && (
          <div className="flex justify-start">
            <p className="max-w-[82%] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[14px] text-verde-oscuro/50 shadow-sm">
              Escribiendo…
            </p>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="border-t border-verde/10 bg-hueso px-5 py-4"
      >
        <div className="mx-auto flex w-full max-w-2xl items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Escribí tu mensaje sobre "${paso.h3}"...`}
            aria-label="Escribí tu mensaje"
            className="flex-1 rounded-full border border-verde/15 bg-white px-4 py-3 text-[14px] text-verde-oscuro outline-none placeholder:text-verde/40 focus:border-ocre"
          />
          <button
            type="submit"
            aria-label="Enviar mensaje"
            disabled={sending}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-verde text-hueso transition-colors hover:bg-verde-oscuro disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </main>
  )
}
