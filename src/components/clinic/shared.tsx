import { useState, type ReactNode } from "react";
import { Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface BookingRequest {
  key: number;
  specialty: string | null;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="mb-3 text-xs font-bold uppercase text-teal-dark sm:text-sm">{eyebrow}</p>
      <h2 className="font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-copy-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}

interface ClinicPhotoProps {
  src: string;
  alt: string;
  className: string;
  imageClassName?: string;
  loading?: "lazy" | "eager";
  width: number;
  height: number;
}

export function ClinicPhoto({
  src,
  alt,
  className,
  imageClassName,
  loading = "lazy",
  width,
  height,
}: ClinicPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {failed ? (
        <div className="clinic-fallback absolute inset-0 flex items-center justify-center" role="img" aria-label={alt}>
          <Smile aria-hidden="true" className="h-10 w-10 text-primary-foreground opacity-40" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          width={width}
          height={height}
          onError={() => setFailed(true)}
          className={cn("absolute inset-0 h-full w-full object-cover", imageClassName)}
        />
      )}
    </div>
  );
}

export const primaryButtonClass =
  "h-12 rounded-full bg-navy px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring sm:text-base";

export const secondaryButtonClass =
  "h-12 rounded-full border border-teal bg-surface px-6 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-soft focus-visible:ring-2 focus-visible:ring-ring sm:text-base";

export const urgencyButtonClass =
  "h-12 rounded-full bg-coral px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral/90 focus-visible:ring-2 focus-visible:ring-ring sm:text-base";

export function ClinicLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a className="inline-flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none" href="#inicio" aria-label="Molar 360, ir al inicio">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal text-primary-foreground">
        <Smile aria-hidden="true" className="h-6 w-6" />
      </span>
      <span className="font-serif text-xl font-bold leading-none text-navy">
        Molar <span className="text-teal-dark">360</span>
        {compact ? null : <span className="sr-only"> Consultorio Dental</span>}
      </span>
    </a>
  );
}

export function ScheduleButton({
  children,
  onClick,
  className,
  variant = "primary",
  icon,
}: {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "urgency";
  icon?: ReactNode;
}) {
  const style = variant === "urgency" ? urgencyButtonClass : variant === "secondary" ? secondaryButtonClass : primaryButtonClass;
  return (
    <Button className={cn(style, className)} onClick={onClick}>
      {icon}
      {children}
    </Button>
  );
}

export function scrollToBooking() {
  if (typeof document === "undefined") return;
  document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth", block: "start" });
}