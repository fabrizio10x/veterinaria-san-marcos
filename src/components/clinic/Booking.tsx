import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock3,
  LockKeyhole,
  Moon,
  Siren,
  Sun,
  Sunset,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { specialties } from "@/data";
import { dateFromKey, dateKey, formatDayLong, isUnavailableSunday, isValidName, isValidPhone } from "@/lib/booking-utils";
import { cn } from "@/lib/utils";
import { SectionHeading, type BookingRequest, primaryButtonClass } from "./shared";
import { SuccessModal } from "./SuccessModal";

interface BookingProps {
  request: BookingRequest | null;
}

interface AppointmentOption {
  name: string;
  icon: LucideIcon;
  urgent: boolean;
}

const appointmentOptions: AppointmentOption[] = [
  ...specialties.map(({ name, icon }) => ({ name, icon, urgent: false })),
  { name: "Urgencia dental", icon: Siren, urgent: true },
];

const appointmentSlots = [
  { label: "Mañana · 9:00 – 12:00", icon: Sun },
  { label: "Tarde · 14:00 – 18:00", icon: Sunset },
  { label: "Noche · 18:00 – 20:00", icon: Moon },
];

const shortWeekdays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const shortMonths = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function makeNextDays(): Date[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(today);
    day.setDate(today.getDate() + index);
    return day;
  });
}

function StepProgress({ step }: { step: number }) {
  const labels = ["Especialidad", "Día", "Turno", "Tus datos"];
  return (
    <ol className="mb-8 grid grid-cols-4" aria-label={`Paso ${step} de 4`}>
      {labels.map((label, index) => {
        const number = index + 1;
        const complete = number < step;
        const current = number === step;
        return (
          <li key={label} className="relative flex flex-col items-center text-center">
            {number < labels.length ? (
              <span className={cn("absolute left-1/2 top-5 h-0.5 w-full", complete ? "bg-navy" : "bg-line")} aria-hidden="true" />
            ) : null}
            <span className={cn(
              "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold",
              complete && "border-navy bg-navy text-primary-foreground",
              current && "border-teal bg-teal text-primary-foreground",
              !complete && !current && "border-line bg-surface text-copy-muted",
            )}>
              {complete ? <Check aria-hidden="true" className="h-5 w-5" /> : number}
            </span>
            <span className={cn("mt-2 hidden text-xs font-medium sm:block", current ? "text-navy" : "text-copy-muted")}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function Booking({ request }: BookingProps) {
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const days = useMemo(makeNextDays, []);
  const urgent = specialty === "Urgencia dental";

  useEffect(() => {
    if (request === null) return;
    setDay(null);
    setSlot(null);
    setName("");
    setPhone("");
    if (request.specialty !== null) {
      setSpecialty(request.specialty);
      setStep(2);
    } else {
      setSpecialty(null);
      setStep(1);
    }
  }, [request?.key, request?.specialty]);

  const selectedDate = day === null ? null : dateFromKey(day);
  const validDetails = isValidName(name) && isValidPhone(phone);
  const nextLabel = step === 1 ? "Continuar" : step === 2 ? "Continuar" : "Continuar";

  const closeModal = () => setIsModalOpen(false);
  const resetFlow = () => {
    setIsModalOpen(false);
    setSpecialty(null);
    setDay(null);
    setSlot(null);
    setName("");
    setPhone("");
    setStep(1);
  };

  const goBack = () => setStep((current) => Math.max(1, current - 1));
  const goForward = () => setStep((current) => Math.min(4, current + 1));

  return (
    <section id="agendar" className="scroll-mt-24 bg-teal-soft py-16 md:py-24">
      <div className="page-container">
        <SectionHeading
          eyebrow="AGENDA EN LÍNEA"
          title="Reserva tu cita en 4 pasos"
          description="Elige especialidad, día y turno. Nosotros confirmamos contigo."
        />
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface p-5 shadow-lg sm:p-8">
          <StepProgress step={step} />

          <div key={step} className="booking-step">
            {step === 1 ? (
              <div>
                <h3 className="font-serif text-2xl font-bold text-navy">¿Qué necesitas?</h3>
                <p className="mt-2 text-sm text-copy-muted">Selecciona la atención que buscas.</p>
                <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                  {appointmentOptions.map(({ name: optionName, icon: Icon, urgent: isUrgent }) => {
                    const selected = specialty === optionName;
                    return (
                      <Button
                        key={optionName}
                        type="button"
                        variant="outline"
                        aria-pressed={selected}
                        onClick={() => setSpecialty(optionName)}
                        className={cn(
                          "h-auto min-h-[5.25rem] justify-start gap-2 whitespace-normal rounded-xl border-line px-3 py-3 text-left text-sm transition-all",
                          selected && !isUrgent && "border-teal bg-teal-soft text-navy ring-2 ring-teal/30",
                          selected && isUrgent && "border-coral bg-coral/10 text-coral ring-2 ring-coral/20",
                          isUrgent && !selected && "border-coral/40 text-coral hover:bg-coral/5",
                        )}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                        <span className="leading-tight">{optionName}</span>
                      </Button>
                    );
                  })}
                </div>
                <div className="mt-7 flex justify-end">
                  <Button className={primaryButtonClass} onClick={goForward} disabled={specialty === null}>
                    {nextLabel}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <div className="flex items-center gap-2">
                  <CalendarDays aria-hidden="true" className="h-5 w-5 text-teal-dark" />
                  <h3 className="font-serif text-2xl font-bold text-navy">Elige el día</h3>
                </div>
                <p className="mt-2 text-sm text-copy-muted">Próximos 7 días · {specialty}</p>
                {urgent ? (
                  <p className="mt-4 rounded-xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm leading-relaxed text-navy">
                    <Siren aria-hidden="true" className="mr-2 inline h-4 w-4 text-coral" />
                    Las urgencias se atienden 24/7 previa cita. Elige el día que necesites.
                  </p>
                ) : null}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-7">
                  {days.map((date) => {
                    const key = dateKey(date);
                    const disabled = specialty === null || isUnavailableSunday(date, specialty);
                    const selected = day === key;
                    return (
                      <Button
                        key={key}
                        type="button"
                        variant="outline"
                        disabled={disabled}
                        aria-pressed={selected}
                        onClick={() => setDay(key)}
                        className={cn(
                          "h-auto min-h-[5.75rem] flex-col gap-1 rounded-xl border-line px-2 py-3 text-center",
                          selected && "border-teal bg-teal-soft text-navy ring-2 ring-teal/30",
                          disabled && "flex-col text-copy-muted opacity-50",
                        )}
                      >
                        <span className="text-xs font-medium">{shortWeekdays[date.getDay()] ?? ""}</span>
                        <span className="font-serif text-xl font-bold">{date.getDate()}</span>
                        <span className="text-xs">{shortMonths[date.getMonth()] ?? ""}</span>
                        {disabled ? <span className="text-[10px]">No disponible</span> : null}
                      </Button>
                    );
                  })}
                </div>
                <div className="mt-7 flex items-center justify-between gap-3">
                  <Button variant="ghost" className="h-11 rounded-full px-5 text-navy" onClick={goBack}>Atrás</Button>
                  <Button className={primaryButtonClass} onClick={goForward} disabled={day === null}>Continuar</Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <div className="flex items-center gap-2">
                  <Clock3 aria-hidden="true" className="h-5 w-5 text-teal-dark" />
                  <h3 className="font-serif text-2xl font-bold text-navy">Elige el turno</h3>
                </div>
                <p className="mt-2 text-sm text-copy-muted">Selecciona el horario que prefieres.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[...appointmentSlots, ...(urgent ? [{ label: "Lo antes posible", icon: Zap }] : [])].map(({ label, icon: Icon }) => {
                    const selected = slot === label;
                    return (
                      <Button
                        key={label}
                        type="button"
                        variant="outline"
                        aria-pressed={selected}
                        onClick={() => setSlot(label)}
                        className={cn(
                          "h-auto min-h-16 justify-start gap-3 rounded-xl border-line px-4 py-4 text-left text-sm font-semibold text-navy",
                          selected && "border-teal bg-teal-soft ring-2 ring-teal/30",
                        )}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal-dark">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <span>{label}</span>
                      </Button>
                    );
                  })}
                </div>
                <div className="mt-7 flex items-center justify-between gap-3">
                  <Button variant="ghost" className="h-11 rounded-full px-5 text-navy" onClick={goBack}>Atrás</Button>
                  <Button className={primaryButtonClass} onClick={goForward} disabled={slot === null}>Continuar</Button>
                </div>
              </div>
            ) : null}

            {step === 4 ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (validDetails && specialty !== null && selectedDate !== null && slot !== null) setIsModalOpen(true);
                }}
              >
                <h3 className="font-serif text-2xl font-bold text-navy">Tus datos</h3>
                <p className="mt-2 text-sm text-copy-muted">Déjanos tus datos para preparar la confirmación.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-navy">
                    Nombre completo
                    <input
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="h-12 w-full rounded-xl border border-input bg-surface px-4 font-normal text-foreground placeholder:text-copy-muted focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Tu nombre completo"
                    />
                    {name.length > 0 && !isValidName(name) ? <span className="text-xs font-normal text-coral">Ingresa al menos 3 caracteres.</span> : null}
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-navy">
                    Celular
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
                      className="h-12 w-full rounded-xl border border-input bg-surface px-4 font-normal text-foreground placeholder:text-copy-muted focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Tu número de celular"
                    />
                    {phone.length > 0 && !isValidPhone(phone) ? <span className="text-xs font-normal text-coral">Ingresa al menos 9 dígitos.</span> : null}
                  </label>
                </div>
                <div className="mt-5 rounded-2xl border border-line bg-cream p-4">
                  <h4 className="text-sm font-bold text-navy">Resumen de tu solicitud</h4>
                  <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                    <div><dt className="text-xs text-copy-muted">Especialidad</dt><dd className="mt-1 font-medium text-navy">{specialty}</dd></div>
                    <div><dt className="text-xs text-copy-muted">Día</dt><dd className="mt-1 font-medium text-navy">{selectedDate === null ? "—" : formatDayLong(selectedDate)}</dd></div>
                    <div><dt className="text-xs text-copy-muted">Turno</dt><dd className="mt-1 font-medium text-navy">{slot}</dd></div>
                  </dl>
                </div>
                <div className="mt-7 flex items-center justify-between gap-3">
                  <Button type="button" variant="ghost" className="h-11 rounded-full px-5 text-navy" onClick={goBack}>Atrás</Button>
                  <Button type="submit" className={cn(primaryButtonClass, "w-full sm:w-auto")} disabled={!validDetails || specialty === null || selectedDate === null || slot === null}>
                    Solicitar mi cita
                  </Button>
                </div>
              </form>
            ) : null}
          </div>
        </div>
        <p className="mx-auto mt-5 flex max-w-3xl items-center justify-center gap-2 px-2 text-center text-xs leading-relaxed text-copy-muted sm:text-sm">
          <LockKeyhole aria-hidden="true" className="h-4 w-4 shrink-0" />
          Vista previa de demostración: no se envía ningún dato.
        </p>
      </div>
      <SuccessModal
        open={isModalOpen}
        specialty={specialty ?? ""}
        day={selectedDate === null ? "" : formatDayLong(selectedDate)}
        slot={slot ?? ""}
        onDismiss={closeModal}
        onConfirm={resetFlow}
      />
    </section>
  );
}