import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronsLeftRight } from "lucide-react";
import smileImage from "@/assets/smile-result.jpg";
import { SectionHeading, ScheduleButton } from "./shared";

interface BeforeAfterProps {
  onRequestBooking: (specialty?: string) => void;
}

export function BeforeAfter({ onRequestBooking }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const sliderStyle = { "--slider-position": `${position}%` } as CSSProperties;

  const updatePosition = (clientX: number) => {
    const bounds = sliderRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0) return;
    const next = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.max(0, Math.min(100, Math.round(next))));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) updatePosition(event.clientX);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) event.preventDefault();
    if (event.key === "ArrowLeft") setPosition((current) => Math.max(0, current - 5));
    if (event.key === "ArrowRight") setPosition((current) => Math.min(100, current + 5));
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  };

  return (
    <section id="antes-despues" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="RESULTADOS"
          title="Resultados que se ven"
          description="Desliza para comparar un ejemplo ilustrativo de diseño de sonrisa y blanqueamiento."
        />
        <div className="mx-auto max-w-3xl">
          <div
            ref={sliderRef}
            role="slider"
            tabIndex={0}
            aria-label="Comparador antes y después"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={position}
            aria-valuetext={`${position}% antes`}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={sliderStyle}
            className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-3xl bg-muted shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img src={smileImage} alt="Sonrisa luminosa después de un tratamiento estético ilustrativo" loading="lazy" width={1200} height={912} className="absolute inset-0 h-full w-full object-cover" />
            <div className="comparison-before absolute inset-0" style={sliderStyle}>
              <img src={smileImage} alt="La misma sonrisa con un tono más opaco antes del tratamiento ilustrativo" loading="lazy" width={1200} height={912} className="before-photo h-full w-full object-cover" />
            </div>
            <span className="absolute left-4 top-4 z-10 rounded-full bg-navy-dark/80 px-3 py-1.5 text-xs font-bold text-primary-foreground">ANTES</span>
            <span className="absolute right-4 top-4 z-10 rounded-full bg-navy-dark/80 px-3 py-1.5 text-xs font-bold text-primary-foreground">DESPUÉS</span>
            <div className="comparison-line absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-surface" style={sliderStyle} aria-hidden="true">
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface bg-navy text-primary-foreground shadow-lg">
                <ChevronsLeftRight className="h-6 w-6" />
              </span>
            </div>
          </div>
          <p className="mt-4 text-center text-sm italic leading-relaxed text-copy-muted">
            Imágenes referenciales. Los resultados varían según cada paciente y se definen tras la evaluación.
          </p>
          <div className="mt-5 flex justify-center">
            <ScheduleButton variant="secondary" onClick={() => onRequestBooking("Estética Dental")}>
              Quiero evaluar mi sonrisa
            </ScheduleButton>
          </div>
        </div>
      </div>
    </section>
  );
}