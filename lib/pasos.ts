export type StepStatus = "completado" | "activo" | "bloqueado"

export interface Step {
  num: string
  title: string
  h3: string
  p: string
  status: StepStatus
  fecha?: string
  desbloqueo?: string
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
    desbloqueo: "Se habilita al cerrar el 2do encuentro · esperando confirmación de agenda",
  },
  {
    num: "04",
    title: "4to encuentro",
    h3: "Hipótesis de identidad",
    p: "Entregaremos la propuesta conceptual: el ADN sobre el cual se edificará todo el diseño de tu proyecto.",
    status: "bloqueado",
    desbloqueo: "Se desbloquea al cerrar el 3er encuentro",
  },
]
