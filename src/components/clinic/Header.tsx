import { useState } from "react";
import { Menu, Siren, X } from "lucide-react";
import { navLinks } from "@/data";
import { Button } from "@/components/ui/button";
import { ClinicLogo, ScheduleButton } from "./shared";

interface HeaderProps {
  onRequestBooking: (specialty?: string) => void;
}

export function Header({ onRequestBooking }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const requestBooking = (specialty?: string) => {
    setMenuOpen(false);
    onRequestBooking(specialty);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="page-container flex h-[68px] items-center justify-between gap-3">
        <ClinicLogo />
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} className="text-sm font-medium text-copy-muted transition-colors hover:text-teal-dark" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <ScheduleButton
              variant="urgency"
              className="h-10 px-4 text-sm"
              onClick={() => requestBooking("Urgencia dental")}
              icon={<Siren aria-hidden="true" />}
            >
              Urgencias 24/7
            </ScheduleButton>
          </div>
          <ScheduleButton className="h-10 px-4 text-sm sm:px-5" onClick={() => requestBooking()}>
            <span className="sm:hidden">Agendar</span>
            <span className="hidden sm:inline">Agendar cita</span>
          </ScheduleButton>
          <Button
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            className="h-11 w-11 rounded-full text-navy lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <div className="border-t border-line bg-surface px-5 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="page-container flex flex-col" aria-label="Menú móvil">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3 text-sm font-medium text-navy"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <ScheduleButton variant="urgency" onClick={() => requestBooking("Urgencia dental")} icon={<Siren aria-hidden="true" />}>
                Urgencias 24/7
              </ScheduleButton>
              <ScheduleButton onClick={() => requestBooking()}>Agendar cita</ScheduleButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}