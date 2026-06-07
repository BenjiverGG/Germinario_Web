import Image from "next/image"

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 border-t border-hueso/10 bg-verde px-6 py-7 md:flex-row md:justify-between md:px-8">
      <div className="flex items-center gap-2.5">
        <Image
          src="/germinario-logo.png"
          alt="Logo de Germinario Arquitectura"
          width={32}
          height={32}
          className="h-7 w-7 rounded-sm"
        />
        <span className="font-serif text-base font-light uppercase tracking-[0.12em] text-hueso">
          Germinario Arquitectura
        </span>
      </div>
      <ul className="flex gap-6">
        <li>
          <a href="#" className="text-[10px] uppercase tracking-[0.18em] text-hueso/50">
            Instagram
          </a>
        </li>
        <li>
          <a href="#" className="text-[10px] uppercase tracking-[0.18em] text-hueso/50">
            Behance
          </a>
        </li>
      </ul>
      <p className="text-[10px] tracking-[0.08em] text-hueso/35">© 2025 Germinario · Córdoba, Argentina</p>
    </footer>
  )
}
