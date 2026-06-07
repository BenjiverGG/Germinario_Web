export function Contacto() {
  return (
    <section className="border-t border-verde-oscuro/10 bg-pistacho px-6 py-14 md:px-10">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-6 text-[10px] uppercase tracking-[0.26em] text-ocre">Empezá tu proceso</p>
          <h2 className="mb-4 font-serif text-3xl font-light leading-tight text-verde md:text-[34px]">
            ¿Tenés un proyecto en mente?
          </h2>
          <p className="mb-6 text-sm leading-[1.9] text-verde-oscuro/75">
            El primer paso es una conversación. Contanos brevemente sobre tu proyecto y te respondemos para coordinar el
            primer encuentro.
          </p>
          <p className="text-xs leading-relaxed tracking-[0.12em] text-verde/60">
            contacto@germinario.arq
            <br />
            Córdoba, Argentina
          </p>
        </div>

        <form className="flex flex-col">
          <input
            type="text"
            placeholder="Nombre"
            className="mb-6 w-full border-b border-verde-oscuro/30 bg-transparent py-3 text-sm text-verde-oscuro outline-none placeholder:text-[12px] placeholder:uppercase placeholder:tracking-[0.12em] placeholder:text-verde-oscuro/40 focus:border-ocre"
          />
          <input
            type="email"
            placeholder="Email"
            className="mb-6 w-full border-b border-verde-oscuro/30 bg-transparent py-3 text-sm text-verde-oscuro outline-none placeholder:text-[12px] placeholder:uppercase placeholder:tracking-[0.12em] placeholder:text-verde-oscuro/40 focus:border-ocre"
          />
          <input
            type="text"
            placeholder="Tipo de proyecto"
            className="mb-6 w-full border-b border-verde-oscuro/30 bg-transparent py-3 text-sm text-verde-oscuro outline-none placeholder:text-[12px] placeholder:uppercase placeholder:tracking-[0.12em] placeholder:text-verde-oscuro/40 focus:border-ocre"
          />
          <textarea
            placeholder="Contanos brevemente sobre tu idea"
            className="mb-6 h-20 w-full resize-none border-b border-verde-oscuro/30 bg-transparent py-3 text-sm text-verde-oscuro outline-none placeholder:text-[12px] placeholder:uppercase placeholder:tracking-[0.12em] placeholder:text-verde-oscuro/40 focus:border-ocre"
          />
          <button
            type="submit"
            className="w-full bg-verde px-8 py-3.5 text-[11px] uppercase tracking-[0.18em] text-hueso"
          >
            Enviar consulta
          </button>
        </form>
      </div>
    </section>
  )
}
