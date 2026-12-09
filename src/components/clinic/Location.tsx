import { Clock3, MapPin, Navigation, Siren, Smile } from "lucide-react";
import { SectionHeading, ScheduleButton } from "./shared";

interface LocationProps {
  onRequestBooking: (specialty?: string) => void;
}

const locationDetails = [
  { icon: MapPin, text: "Calle Porta 170, Miraflores, Lima" },
  { icon: Navigation, text: "A 1 cuadra del Parque Kennedy" },
  { icon: Clock3, text: "Urgencias 24/7 previa cita" },
  { icon: Smile, text: "Atención personalizada" },
];

export function Location({ onRequestBooking }: LocationProps) {
  return (
    <section id="ubicacion" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="page-container">
        <SectionHeading eyebrow="UBICACIÓN" title="Te esperamos en el corazón de Miraflores" />
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <ul className="grid gap-3">
              {locationDetails.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-navy">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ScheduleButton onClick={() => onRequestBooking()}>Agendar mi cita</ScheduleButton>
              <ScheduleButton variant="urgency" onClick={() => onRequestBooking("Urgencia dental")} icon={<Siren aria-hidden="true" />}>
                Urgencias 24/7
              </ScheduleButton>
            </div>
          </div>
          <div>
            <div className="map-pattern relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-line">
              <span className="absolute left-[17%] top-[20%] h-24 w-24 rounded-full border border-teal/25" aria-hidden="true" />
              <span className="absolute bottom-[18%] right-[14%] h-32 w-32 rounded-full border border-teal/25" aria-hidden="true" />
              <div className="absolute left-0 top-[35%] h-2 w-full -rotate-12 bg-surface/80" aria-hidden="true" />
              <div className="absolute left-[25%] top-0 h-full w-2 rotate-12 bg-surface/80" aria-hidden="true" />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <span className="map-pulse flex h-14 w-14 items-center justify-center rounded-full bg-coral text-primary-foreground">
                  <MapPin aria-hidden="true" className="h-7 w-7" />
                </span>
                <div className="rounded-xl border border-line bg-surface px-4 py-3 text-center shadow-lg">
                  <p className="font-serif font-bold text-navy">Molar 360</p>
                  <p className="mt-1 text-xs text-copy-muted">Calle Porta 170</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-center">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Calle+Porta+170+Miraflores+Lima"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-teal-dark underline decoration-teal/40 underline-offset-4 transition-colors hover:text-navy"
              >
                Cómo llegar <Navigation aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}