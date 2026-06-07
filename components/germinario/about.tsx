export function About() {
  return (
    <section className="grid grid-cols-1 bg-pistacho md:grid-cols-2">
      <div className="border-b border-verde-oscuro/10 px-6 py-14 md:border-b-0 md:border-r md:px-10">
        <p className="mb-6 text-[10px] uppercase tracking-[0.26em] text-ocre">Quiénes somos</p>
        <h2 className="mb-6 font-serif text-3xl font-light leading-tight text-verde md:text-[34px]">
          Un estudio que diseña desde la escucha
        </h2>
        <p className="text-sm leading-[1.9] text-verde-oscuro/80">
          Germinario es un estudio de arquitectura que cree que cada proyecto tiene un ADN único. No imponemos
          estilos: acompañamos un proceso de cocreación donde el diseño emerge de la historia, los valores y el
          propósito real de cada cliente.
          <br />
          <br />
          Trabajamos viviendas, espacios colectivos y proyectos de uso mixto en todo el país.
        </p>
      </div>
      <div className="px-6 py-14 md:px-10">
        <p className="mb-6 text-[10px] uppercase tracking-[0.26em] text-ocre">Nuestra filosofía</p>
        <p className="text-sm leading-[1.9] text-verde-oscuro/80">
          Entendemos que el espacio que habitás habla de quién sos. Por eso antes de diseñar, investigamos. Antes de
          construir, conectamos.
        </p>
        <blockquote className="mt-6 border-l-2 border-ocre-suave pl-6 font-serif text-[26px] font-light italic leading-[1.4] text-verde">
          &ldquo;La arquitectura más honesta es la que germina desde adentro hacia afuera.&rdquo;
        </blockquote>
      </div>
    </section>
  )
}
