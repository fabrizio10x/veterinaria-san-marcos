import { Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { urgencyButtonClass } from "./shared";

interface FloatingUrgencyProps {
  onRequestBooking: (specialty?: string) => void;
}

export function FloatingUrgency({ onRequestBooking }: FloatingUrgencyProps) {
  return (
    <Button
      aria-label="Urgencias 24/7, agendar atención de urgencia"
      className={cn("floating-urgency urgency-pulse fixed right-4 z-30 h-12 w-12 rounded-full px-0 text-primary-foreground sm:w-auto sm:px-5", urgencyButtonClass)}
      onClick={() => onRequestBooking("Urgencia dental")}
    >
      <Siren aria-hidden="true" className="h-5 w-5" />
      <span className="hidden sm:inline">Urgencias 24/7</span>
    </Button>
  );
}