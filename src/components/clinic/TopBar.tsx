import { Clock3 } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-navy-dark px-4 py-2 text-center text-xs text-primary-foreground sm:text-sm">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 leading-relaxed">
        <Clock3 aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-teal-light" />
        <span>Emergencias odontológicas 24/7 (previa cita) · Calle Porta 170, Miraflores</span>
      </p>
    </div>
  );
}