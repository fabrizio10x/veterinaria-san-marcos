import { Star } from "lucide-react";
import { testimonials } from "@/data";
import { SectionHeading } from "./shared";

function StarRow({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-gold ${className}`} aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" className="h-4 w-4 fill-current" />)}
    </span>
  );
}

export function Testimonials() {
  return (
    <section id="opiniones" className="scroll-mt-24 bg-teal-soft py-16 md:py-24">
      <div className="page-container">
        <SectionHeading eyebrow="OPINIONES" title="Lo que dicen nuestros pacientes" />
        <div className="mb-7 flex items-center justify-center gap-2">
          <StarRow />
          <span className="font-semibold text-navy">4.9 en Google</span>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {testimonials.map((testimonial) => (
            <article key={testimonial.initials} className="flex w-[min(85vw,22rem)] shrink-0 snap-center flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm md:w-auto md:shrink">
              <StarRow />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-navy">“{testimonial.quote}”</blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-xs font-bold text-primary-foreground" aria-hidden="true">
                  {testimonial.initials}
                </span>
                <p className="text-sm font-semibold text-navy">{testimonial.author}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-copy-muted">Testimonios ilustrativos para la vista previa.</p>
      </div>
    </section>
  );
}