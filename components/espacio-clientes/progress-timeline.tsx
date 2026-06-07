"use client"

import { Check, Lock } from "lucide-react"

export type StepStatus = "completado" | "activo" | "bloqueado"

export interface Step {
  num: string
  title: string
  h3: string
  p: string
  status: StepStatus
  fecha?: string
}

export const pasos: Step[] = [
  {
    num: "01",
    title: "1er encuentro",
    h3: "Conectar con la historia",
    p: "Conocimos tu historia personal y la del proyecto. Quedaron sentadas las bases desde las que todo va a crecer.",
    status: "completado",
  },
  {
    num: "02",
    title: "2do encuentro",
    h3: "Alinear perspectivas",
    p: "Profundizamos en tu visión: qué esperás del espacio y cómo querés que se sienta habitarlo cada día.",
    status: "activo",
    fecha: "Jueves 18 de junio · 10:30 hs",
  },
  {
    num: "03",
    title: "3er encuentro",
    h3: "Definir el propósito",
    p: 'Descubriremos el verdadero "para qué": las metas reales, las necesidades profundas y el legado que querés construir.',
    status: "bloqueado",
  },
  {
    num: "04",
    title: "4to encuentro",
    h3: "Hipótesis de identidad",
    p: "Entregaremos la propuesta conceptual: el ADN sobre el cual se edificará todo el diseño de tu proyecto.",
    status: "bloqueado",
  },
]

function StepIcon({ status }: { status: StepStatus }) {
  if (status === "completado") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pistacho text-verde-oscuro">
        <Check className="h-5 w-5" strokeWidth={2.5} />
      </span>
    )
  }
  if (status === "bloqueado") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-hueso/20 bg-transparent text-hueso/40">
        <Lock className="h-4 w-4" strokeWidth={2} />
      </span>
    )
  }
  return (
    <span className="relative flex h-11 w-11 items-center justify-center">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ocre/40" />
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-ocre font-serif text-lg text-white">
        02
      </span>
    </span>
  )
}

export function ProgressTimeline() {
  return (
    <section className="bg-verde px-6 py-14 md:px-10" aria-labelledby="progreso-titulo">
      <div className="mb-12 flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
        <h2 id="progreso-titulo" className="font-serif text-3xl font-light leading-[1.15] text-hueso md:text-[38px]">
          Tu proceso en el <em className="italic text-ocre">Método Germinario</em>
        </h2>
        <span className="text-xs uppercase tracking-[0.18em] text-hueso/55">1 de 4 encuentros completados</span>
      </div>

      <ol className="relative flex flex-col gap-0">
        {pasos.map((p, i) => {
          const isActive = p.status === "activo"
          const isCompleted = p.status === "completado"
          const isLocked = p.status === "bloqueado"
          return (
            <li key={p.num} className="relative flex gap-5 pb-8 last:pb-0">
              {/* connector line */}
              {i < pasos.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute left-[21px] top-12 h-[calc(100%-2rem)] w-px ${
                    isCompleted ? "bg-pistacho/50" : "bg-hueso/15"
                  }`}
                />
              )}
              <div className="shrink-0">
                <StepIcon status={p.status} />
              </div>
              <div
                className={`flex-1 rounded-lg p-6 transition-all ${
                  isActive
                    ? "border-l-2 border-ocre bg-white shadow-lg shadow-black/10"
                    : isLocked
                      ? "border-l-2 border-transparent opacity-50"
                      : "border-l-2 border-transparent opacity-70"
                }`}
              >
                <div className="mb-2 flex items-center gap-3">
                  <span
                    className={`font-serif text-[28px] font-light leading-none ${
                      isActive ? "text-ocre" : isLocked ? "text-hueso/40" : "text-pistacho"
                    }`}
                  >
                    {p.num}
                  </span>
                  <span
                    className={`text-[11px] uppercase tracking-[0.18em] ${
                      isActive ? "text-ocre-suave" : isLocked ? "text-hueso/40" : "text-pistacho/80"
                    }`}
                  >
                    {p.title}
                    {isCompleted && " · procesado"}
                    {isActive && " · en curso"}
                    {isLocked && " · bloqueado"}
                  </span>
                </div>
                <h3
                  className={`mb-2 font-serif text-xl font-light leading-tight ${
                    isActive ? "text-verde-oscuro" : isLocked ? "text-hueso/45" : "text-hueso/70 line-through decoration-pistacho/40"
                  }`}
                >
                  {p.h3}
                </h3>
                <p
                  className={`text-[13px] leading-[1.8] ${
                    isActive ? "text-verde-oscuro/70" : isLocked ? "text-hueso/40" : "text-hueso/55"
                  }`}
                >
                  {p.p}
                </p>
                {isActive && p.fecha && (
                  <div className="mt-5 flex flex-col gap-1 rounded-md bg-pistacho px-4 py-3">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-verde/60">Próximo encuentro</span>
                    <span className="font-sans text-sm font-medium text-verde-oscuro">{p.fecha}</span>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
