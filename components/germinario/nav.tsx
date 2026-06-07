import Image from "next/image"
import Link from "next/link"

export function Nav() {
  const links = ["El método", "Proyectos", "Estudio", "Contacto"]
  return (
    <nav className="flex flex-col items-center gap-4 bg-verde px-6 py-5 md:flex-row md:justify-between md:px-8">
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/germinario-logo.png"
          alt="Logo de Germinario Arquitectura"
          width={44}
          height={44}
          className="h-10 w-10 rounded-sm"
          priority
        />
        <span className="font-serif text-xl font-light uppercase tracking-[0.14em] text-hueso">
          Germinario Arquitectura
        </span>
      </Link>
      <ul className="flex flex-wrap items-center justify-center gap-5 md:gap-7">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[11px] uppercase tracking-[0.16em] text-hueso opacity-85 transition-opacity hover:opacity-100"
            >
              {link}
            </a>
          </li>
        ))}
        <li>
          <Link
            href="/espacio-clientes"
            className="bg-ocre px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-verde transition-colors hover:bg-ocre-suave"
          >
            Espacio clientes
          </Link>
        </li>
      </ul>
    </nav>
  )
}
