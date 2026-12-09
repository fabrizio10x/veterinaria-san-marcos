import interiorImage from "@/assets/clinic-interior.jpg";
import { clinicSteps } from "@/data";
import { ClinicPhoto, SectionHeading } from "./shared";

export function Process() {
  return (
    <section id="proceso" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="page-container">
        <SectionHeading eyebrow="TU EXPERIENCIA" title="Así es tu experiencia en Molar 360" />
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
          <ol className="relative grid gap-7 md:grid-cols-3 md:gap-5">
            {clinicSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 md:flex-col md:items-start">
                {index < clinicSteps.length - 1 ? (
                  <span className="absolute left-6 top-12 h-[calc(100%+0.25rem)] border-l-2 border-dashed border-teal/50 md:left-6 md:top-6 md:h-0 md:w-[calc(100%+1rem)] md:border-l-0 md:border-t-2" aria-hidden="true" />
                ) : null}
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-lg font-bold text-primary-foreground shadow-sm">
                  {index + 1}
                </span>
                <div className="pt-1 md:pt-4">
                  <h3 className="font-serif text-xl font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-copy-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="relative">
            <ClinicPhoto
              src={interiorImage}
              alt="Interior luminoso, limpio y moderno del consultorio dental Molar 360"
              width={1200}
              height={912}
              className="aspect-[4/3] rounded-3xl shadow-lg"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full border border-surface/70 bg-surface/90 px-4 py-2 text-xs font-semibold text-navy shadow-sm backdrop-blur sm:bottom-5 sm:left-5 sm:text-sm">
              Un espacio limpio, moderno y acogedor
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}