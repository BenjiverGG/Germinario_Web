"use client"

import Link from "next/link"
import { Check, Lock, MessageCircle } from "lucide-react"
import { pasos, type StepStatus } from "@/lib/pasos"

export { pasos } from "@/lib/pasos"
export type { Step, StepStatus } from "@/lib/pasos"

function StepIcon({ status }: { status: StepStatus }) {
  if (status === "completado") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-verde-oscuro text-pistacho shadow-[0_0_14px_rgba(14,68,54,0.55)]">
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
      <div className="mb-14 flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
        <h2 id="progreso-titulo" className="font-serif text-3xl font-light leading-[1.15] text-hueso md:text-[38px]">
          Tu proceso en el <em className="italic text-ocre">Método Germinario</em>
        </h2>
        <span className="text-xs uppercase tracking-[0.18em] text-hueso/55">1 de 4 encuentros completados</span>
      </div>

      <p className="mb-8 text-[11px] uppercase tracking-[0.18em] text-hueso/40">
        Tocá un encuentro para conversar sobre ese paso con el asistente
      </p>

      <ol className="relative flex flex-col gap-12 md:flex-row md:items-start md:gap-0">
        {pasos.map((p, i) => {
          const isActive = p.status === "activo"
          const isCompleted = p.status === "completado"
          const isLocked = p.status === "bloqueado"
          return (
            <li key={p.num} className="relative flex md:flex-1">
              <Link
                href={`/espacio-clientes/chat/${p.num}`}
                className="group flex flex-1 flex-col items-center gap-5 rounded-lg px-3 pb-2 pt-1 text-center transition-colors hover:bg-white/5 md:px-5"
              >
                <StepIcon status={p.status} />

                <div className="flex max-w-[260px] flex-col items-center">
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
                      isActive
                        ? "text-hueso"
                        : isLocked
                          ? "text-hueso/45"
                          : "text-hueso/70 line-through decoration-pistacho/40"
                    }`}
                  >
                    {p.h3}
                  </h3>
                  <p
                    className={`text-[13px] leading-[1.8] ${
                      isActive ? "text-hueso/70" : isLocked ? "text-hueso/40" : "text-hueso/55"
                    }`}
                  >
                    {p.p}
                  </p>
                  {isActive && p.fecha && (
                    <div className="mt-5 flex w-full flex-col items-center gap-1 rounded-md bg-pistacho px-4 py-3">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-verde/60">Próximo encuentro</span>
                      <span className="font-sans text-sm font-medium text-verde-oscuro">{p.fecha}</span>
                    </div>
                  )}
                  {isLocked && p.desbloqueo && (
                    <div className="mt-4 flex items-center gap-2">
                      <Lock className="h-3 w-3 shrink-0 text-hueso/35" strokeWidth={2} />
                      <span className="text-[11px] leading-snug text-hueso/40">{p.desbloqueo}</span>
                    </div>
                  )}
                  <span
                    className={`mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      isActive ? "text-ocre" : "text-hueso/35 group-hover:text-hueso/70"
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                    Conversar sobre este paso
                  </span>
                </div>
              </Link>

              {/* connector line hacia el siguiente paso */}
              {i < pasos.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute left-[calc(50%+22px)] right-[calc(-50%+22px)] top-[22px] hidden h-px md:block ${
                    isCompleted ? "bg-verde-oscuro/60" : "bg-hueso/15"
                  }`}
                />
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
