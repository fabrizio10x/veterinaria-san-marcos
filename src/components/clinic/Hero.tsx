import { Check, Siren, Star } from "lucide-react";
import heroImage from "@/assets/clinic-hero.jpg";
import { ClinicPhoto, ScheduleButton } from "./shared";

interface HeroProps {
  onRequestBooking: (specialty?: string) => void;
}

export function Hero({ onRequestBooking }: HeroProps) {
  return (
    <section id="inicio" className="hero-wash overflow-hidden bg-surface py-12 sm:py-16 lg:py-20">
      <div className="page-container grid items-center gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-soft px-4 py-2 text-sm font-semibold text-teal-dark">
            <Star aria-hidden="true" className="h-4 w-4 fill-gold text-gold" />
            <span>4.9 en Google · Miraflores, Lima</span>
          </div>
          <h1 className="max-w-xl font-serif text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
            Tu sonrisa merece precisión y calidez.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-copy-muted sm:text-lg">
            Odontología integral y estética dental en el corazón de Miraflores, a una cuadra del Parque Kennedy. Diagnóstico con cámara intraoral de alta precisión y atención personalizada de principio a fin.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ScheduleButton onClick={() => onRequestBooking()}>Agendar mi cita</ScheduleButton>
            <ScheduleButton
              variant="urgency"
              onClick={() => onRequestBooking("Urgencia dental")}
              icon={<Siren aria-hidden="true" />}
            >
              Tengo una urgencia dental
            </ScheduleButton>
          </div>
          <ul className="mt-7 flex flex-col gap-2.5 text-sm text-navy sm:flex-row sm:flex-wrap sm:gap-x-5">
            {["Cámara intraoral", "Atención personalizada", "Urgencias 24/7 previa cita"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-dark" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:ml-auto">
          <ClinicPhoto
            src={heroImage}
            alt="Paciente sonriendo en un consultorio dental moderno y luminoso"
            loading="eager"
            width={1200}
            height={1504}
            className="aspect-[4/5] rounded-3xl shadow-lg lg:aspect-square"
          />
          <div className="absolute bottom-4 left-4 max-w-[min(19rem,calc(100%-2rem))] rounded-2xl border border-surface/70 bg-surface/90 px-4 py-3 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6">
            <div className="flex items-center gap-1 text-gold" aria-label="Cinco estrellas">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} aria-hidden="true" className="h-4 w-4 fill-current" />
              ))}
              <span className="ml-1 text-sm font-bold text-navy">4.9 en Google</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-copy-muted">Pacientes destacan nuestra calidez y limpieza</p>
          </div>
        </div>
      </div>
    </section>
  );
}