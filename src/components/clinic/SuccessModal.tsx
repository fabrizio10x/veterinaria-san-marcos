import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryButtonClass } from "./shared";

interface SuccessModalProps {
  open: boolean;
  specialty: string;
  day: string;
  slot: string;
  onDismiss: () => void;
  onConfirm: () => void;
}

export function SuccessModal({ open, specialty, day, slot, onDismiss, onConfirm }: SuccessModalProps) {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    document.addEventListener("keydown", handleKeyDown);
    confirmButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onDismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-navy-dark/60 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.currentTarget === event.target) onDismiss();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        className="w-full max-w-md rounded-3xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-soft text-teal-dark">
          <CheckCircle2 aria-hidden="true" className="h-9 w-9" />
        </div>
        <h2 id="success-title" className="mt-5 text-center font-serif text-3xl font-bold text-navy">
          Vista Previa Interactiva
        </h2>
        <p className="mt-3 text-center leading-relaxed text-copy-muted">
          En la versión publicada, esta solicitud de cita llegará directamente al WhatsApp oficial de Consultorio Dental Molar 360.
        </p>
        <div className="mt-6 rounded-2xl border border-line bg-cream p-4">
          <h3 className="text-sm font-bold text-navy">Resumen de tu solicitud</h3>
          <dl className="mt-3 grid gap-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-copy-muted">Especialidad</dt><dd className="text-right font-medium text-navy">{specialty}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-copy-muted">Día</dt><dd className="text-right font-medium text-navy">{day}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-copy-muted">Turno</dt><dd className="text-right font-medium text-navy">{slot}</dd></div>
          </dl>
        </div>
        <Button ref={confirmButtonRef} className={`${primaryButtonClass} mt-6 w-full`} onClick={onConfirm}>
          Entendido
        </Button>
      </section>
    </div>
  );
}