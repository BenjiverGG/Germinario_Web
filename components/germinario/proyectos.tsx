export function Proyectos() {
  return (
    <section className="bg-verde-oscuro px-6 py-14 md:px-10">
      <div className="mb-8 flex items-baseline justify-between">
        <h2 className="font-serif text-3xl font-light text-hueso md:text-[32px]">Proyectos</h2>
        <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-ocre">
          Ver todos →
        </a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-hueso/10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden bg-verde/60 p-8">
          <svg className="absolute left-0 top-0 h-full w-full opacity-20" viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="40" y="60" width="180" height="130" fill="#E3ECE3" />
            <rect x="90" y="40" width="80" height="20" fill="#E3ECE3" />
            <rect x="220" y="90" width="60" height="100" fill="#E3ECE3" />
          </svg>
          <p className="relative z-10 font-serif text-[22px] font-light text-hueso">Casa Nogal</p>
          <p className="relative z-10 mt-1 text-[10px] uppercase tracking-[0.18em] text-ocre-suave">
            Vivienda unifamiliar · Mendoza, 2024
          </p>
        </div>

        <div className="relative flex min-h-[180px] flex-col justify-end overflow-hidden bg-verde-oscuro/50 p-8">
          <svg className="absolute left-0 top-0 h-full w-full opacity-20" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="100" cy="70" r="55" fill="#E3ECE3" />
            <rect x="20" y="110" width="160" height="60" fill="#E3ECE3" />
          </svg>
          <p className="relative z-10 font-serif text-[22px] font-light text-hueso">Espacio Brote</p>
          <p className="relative z-10 mt-1 text-[10px] uppercase tracking-[0.18em] text-ocre-suave">
            Cowork · Córdoba, 2023
          </p>
        </div>

        <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden bg-ocre p-8">
          <p className="relative z-10 font-serif text-[22px] font-light text-verde">Rancho La Raíz</p>
          <p className="relative z-10 mt-1 text-[10px] uppercase tracking-[0.18em] text-verde-oscuro">
            Arquitectura rural · San Luis, 2023
          </p>
        </div>
      </div>
    </section>
  )
}
