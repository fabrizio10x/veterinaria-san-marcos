import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { specialties } from "@/data";
import { SectionHeading } from "./shared";

interface SpecialtiesProps {
  onRequestBooking: (specialty?: string) => void;
}

export function Specialties({ onRequestBooking }: SpecialtiesProps) {
  return (
    <section id="especialidades" className="scroll-mt-24 bg-cream py-16 md:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="NUESTRAS ESPECIALIDADES"
          title="Todo lo que tu sonrisa necesita, en un solo lugar"
          description="Ocho especialidades coordinadas por profesionales que conocen tu caso completo."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map(({ name, description, icon: Icon }) => (
            <article
              key={name}
              className="flex min-h-[17rem] flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="font-serif text-xl font-bold text-navy">{name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-copy-muted">{description}</p>
              <Button
                variant="ghost"
                className="mt-4 h-auto justify-start gap-1 px-0 py-2 text-sm font-semibold text-teal-dark hover:bg-transparent hover:text-navy"
                onClick={() => onRequestBooking(name)}
              >
                Agendar esta especialidad <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}