"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"

interface ChatMessage {
  from: "bot" | "user"
  text: string
}

const quickReplies = [
  "Reprogramar mi próximo encuentro",
  "Tengo una duda sobre los entregables",
  "Dejar un mensaje para el arquitecto",
]

// Respuestas simuladas según la intención del cliente
function getBotReply(input: string): string {
  const t = input.toLowerCase()
  if (t.includes("reprogram") || t.includes("agendar") || t.includes("reunión") || t.includes("encuentro") || t.includes("fecha")) {
    return "Con gusto reprogramamos tu 2do encuentro (hoy agendado para el jueves 18 de junio a las 10:30 hs). ¿Qué día y horario te quedan más cómodos? Te confirmamos la nueva fecha en el día."
  }
  if (t.includes("entregable") || t.includes("duda") || t.includes("entrega") || t.includes("plano") || t.includes("propuesta")) {
    return "Claro. En esta etapa todavía no hay entregables formales: estamos alineando perspectivas. La primera entrega conceptual llega al cerrar el 4to encuentro. ¿Querés que te detalle qué incluye?"
  }
  if (t.includes("arquitecto") || t.includes("mensaje") || t.includes("hablar")) {
    return "Dejame tu mensaje y se lo hago llegar al arquitecto directamente. Te responde personalmente dentro de las próximas 24 hs hábiles. ¿Qué te gustaría contarle?"
  }
  return "Gracias por escribir. Tomo nota y te acompañamos en lo que necesites de tu proceso. ¿Querés reprogramar el encuentro, consultar por entregables o dejar un mensaje para el arquitecto?"
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: "bot",
      text: "Hola, soy el asistente de Germinario. Vi que ya completaste tu primer encuentro: ¡felicitaciones por dar el primer paso! Estás por vivir el 2do encuentro, donde vamos a alinear perspectivas. ¿En qué puedo ayudarte?",
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  // Disparador proactivo: abre el chat 1.5s después de cargar
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { from: "user", text: trimmed }])
    setInput("")
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: getBotReply(trimmed) }])
    }, 650)
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Cerrar chat de asistencia" : "Abrir chat de asistencia"}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ocre text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 md:bottom-7 md:right-7"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Ventana del chat */}
      {open && (
        <div
          role="dialog"
          aria-label="Asistente de Germinario Arquitectura"
          className="fixed bottom-24 right-5 z-50 flex h-[min(78vh,560px)] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl bg-hueso shadow-2xl shadow-black/30 md:bottom-28 md:right-7"
        >
          {/* Header */}
          <header className="flex items-center gap-3 bg-verde px-5 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ocre font-serif text-base text-white">
              G
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-base font-light leading-tight text-hueso">Germinario Arquitectura</span>
              <span className="flex items-center gap-1.5 text-[11px] text-pistacho/80">
                <span className="h-1.5 w-1.5 rounded-full bg-pistacho" />
                En línea
              </span>
            </div>
          </header>

          {/* Mensajes */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[13px] leading-[1.6] ${
                    m.from === "user"
                      ? "rounded-br-sm bg-ocre text-white"
                      : "rounded-bl-sm bg-white text-verde-oscuro"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}

            {/* Respuestas rápidas (solo al inicio) */}
            {messages.length === 1 && (
              <div className="flex flex-col gap-2 pt-1">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-verde/20 bg-pistacho/60 px-4 py-2 text-left text-[12px] text-verde-oscuro transition-colors hover:bg-pistacho"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-2 border-t border-verde/10 bg-hueso px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribí tu mensaje..."
              aria-label="Escribí tu mensaje"
              className="flex-1 rounded-full border border-verde/15 bg-white px-4 py-2.5 text-[13px] text-verde-oscuro outline-none placeholder:text-verde/40 focus:border-ocre"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-verde text-hueso transition-colors hover:bg-verde-oscuro"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
