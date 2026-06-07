export function Hero() {
  return (
    <section className="grid min-h-[80vh] grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col justify-center bg-pistacho px-6 py-16 md:px-10 md:py-20">
        <p className="mb-7 text-[10px] uppercase tracking-[0.28em] text-ocre">
          Estudio de arquitectura · Argentina
        </p>
        <h1 className="mb-6 font-serif text-4xl font-light leading-[1.1] text-verde md:text-[54px]">
          Donde la <em className="italic text-ocre-suave">arquitectura</em> comienza por escucharte
        </h1>
        <p className="mb-9 max-w-[380px] text-sm leading-[1.9] text-verde-oscuro/80">
          Antes de trazar una línea, nos sentamos a conocer tu historia. El Método Germinario parte de vos para
          construir espacios con identidad propia.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-verde px-7 py-3.5 text-[11px] uppercase tracking-[0.16em] text-hueso">
            Conocé el método
          </button>
          <button className="border-[1.5px] border-verde bg-transparent px-7 py-3.5 text-[11px] font-light uppercase tracking-[0.16em] text-verde">
            Ver proyectos
          </button>
        </div>
      </div>

      <div className="relative flex items-end overflow-hidden bg-verde p-8">
        <svg
          className="absolute left-0 top-0 h-full w-full"
          viewBox="0 0 400 600"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="400" height="600" fill="#044F39" />
          <rect x="60" y="200" width="160" height="280" fill="#0E4436" />
          <rect x="230" y="260" width="110" height="220" fill="#0A3D2E" />
          <rect x="100" y="160" width="80" height="40" fill="#0E4436" />
          <line x1="190" y1="60" x2="190" y2="160" stroke="#E5883C" strokeWidth="1" opacity="0.7" />
          <circle cx="190" cy="52" r="10" fill="#E5883C" opacity="0.6" />
          <ellipse cx="60" cy="220" rx="35" ry="60" fill="#E2EECE" opacity="0.06" />
          <ellipse cx="350" cy="280" rx="28" ry="48" fill="#E2EECE" opacity="0.05" />
          <rect x="90" y="230" width="30" height="40" fill="#E2EECE" opacity="0.08" />
          <rect x="140" y="250" width="30" height="40" fill="#E2EECE" opacity="0.08" />
          <rect x="250" y="290" width="25" height="35" fill="#E2EECE" opacity="0.06" />
          <line x1="40" y1="480" x2="370" y2="480" stroke="#E3ECE3" strokeWidth="0.5" opacity="0.15" />
        </svg>
        <span className="relative z-10 border-l-2 border-ocre bg-verde/75 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-hueso">
          Hipótesis de identidad · Proceso vivo
        </span>
      </div>
    </section>
  )
}
