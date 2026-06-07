const encuentros = [
  {
    num: "01",
    title: "1er encuentro",
    h3: "Conectar con la historia",
    p: "El primer encuentro se centra en conocer tu historia personal y la del proyecto, sentando las bases desde las que todo crecerá.",
  },
  {
    num: "02",
    title: "2do encuentro",
    h3: "Alinear perspectivas",
    p: "Profundizamos en tu visión. Entendemos qué esperás del espacio y cómo querés que se sienta habitarlo cada día.",
  },
  {
    num: "03",
    title: "3er encuentro",
    h3: "Definir el propósito",
    p: 'Descubrimos el verdadero "para qué" del proyecto: las metas reales, las necesidades profundas y el legado que querés construir.',
  },
  {
    num: "04",
    title: "4to encuentro",
    h3: "Hipótesis de identidad",
    p: "Entregamos la propuesta conceptual: el ADN sobre el cual se edificará todo el diseño arquitectónico de tu proyecto.",
  },
]

export function Method() {
  return (
    <section className="bg-verde px-6 py-14 md:px-10">
      <div className="mb-12 flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
        <h2 className="font-serif text-3xl font-light leading-[1.15] text-hueso md:text-[38px]">
          El Método <em className="italic text-ocre">Germinario</em>
        </h2>
        <span className="text-xs uppercase tracking-[0.18em] text-hueso/55">4 encuentros · 1 identidad</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-hueso/10 sm:grid-cols-2 lg:grid-cols-4">
        {encuentros.map((e) => (
          <div key={e.num} className="border-t-2 border-transparent bg-verde p-6 transition-colors hover:border-ocre">
            <div className="mb-3 font-serif text-[44px] font-light leading-none text-ocre">{e.num}</div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-ocre-suave">{e.title}</p>
            <h3 className="mb-3 font-serif text-xl font-light leading-tight text-hueso">{e.h3}</h3>
            <p className="text-[13px] leading-[1.8] text-hueso/65">{e.p}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
