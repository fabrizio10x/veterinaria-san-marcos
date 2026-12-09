import { Smile } from "lucide-react";
import { navLinks } from "@/data";

export function Footer() {
  return (
    <footer className="bg-navy-dark py-10 text-primary-foreground sm:py-12">
      <div className="page-container">
        <div className="grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-start">
          <div>
            <a className="inline-flex items-center gap-2.5 rounded-lg" href="#inicio" aria-label="Molar 360, ir al inicio">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-primary-foreground">
                <Smile aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="font-serif text-xl font-bold text-primary-foreground">Molar <span className="text-teal-light">360</span></span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/75">
              Consultorio Dental Molar 360 · Odontología integral y estética dental
            </p>
            <p className="mt-2 text-sm text-primary-foreground/75">Calle Porta 170, Miraflores, Lima</p>
          </div>
          <nav aria-label="Enlaces del pie de página">
            <p className="mb-3 text-sm font-semibold text-teal-light">Explora</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-primary-foreground/15 pt-5 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© Consultorio Dental Molar 360</p>
          <p>Propuesta de Diseño Web - Vista Previa</p>
        </div>
      </div>
    </footer>
  );
}