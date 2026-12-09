import { Camera } from "lucide-react";
import { clinicDoctors } from "@/data";
import { SectionHeading } from "./shared";

export function Team() {
  return (
    <section id="equipo" className="scroll-mt-24 bg-cream py-16 md:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="NUESTRO EQUIPO MÉDICO"
          title="Profesionales que te conocen por tu nombre"
          description="Atención cercana, explicaciones claras y un plan pensado para ti."
        />
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {clinicDoctors.map((doctor) => (
            <article key={doctor.initials} className="flex flex-col items-center rounded-3xl border border-line bg-surface px-6 py-7 text-center shadow-sm sm:px-8">
              <div className="clinic-avatar flex h-28 w-28 items-center justify-center rounded-full text-primary-foreground">
                <span className="font-serif text-4xl font-bold">{doctor.initials}</span>
              </div>
              <h3 className="mt-5 font-serif text-2xl font-bold text-navy">{doctor.name}</h3>
              <span className="mt-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-dark">{doctor.role}</span>
              <p className="mt-4 text-sm font-semibold text-navy">{doctor.specialty}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-copy-muted">{doctor.bio}</p>
              <p className="mt-5 flex items-center gap-2 text-xs italic text-copy-muted">
                <Camera aria-hidden="true" className="h-4 w-4" />
                Espacio reservado para fotografía oficial
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-surface px-4 py-2.5 text-center text-sm font-medium text-navy">
            <Camera aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-dark" />
            Evaluación con cámara intraoral de alta precisión
          </p>
        </div>
      </div>
    </section>
  );
}