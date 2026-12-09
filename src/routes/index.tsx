import { createFileRoute } from "@tanstack/react-router";
import { VetClinicPage } from "@/components/VetClinicPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clínica Veterinaria San Marcos | Más de 30 años cuidando a tu engreído" },
      { name: "description", content: "Atención veterinaria integral, emergencias 24 horas, ecografía, rayos X y grooming en San Juan de Miraflores, Lima." },
      { property: "og:title", content: "Clínica Veterinaria San Marcos | Atención Integral y Emergencias 24h" },
      { property: "og:description", content: "Más de 30 años de experiencia cuidando a tu mascota. Reserva tu cita o baño por WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VetClinicPage,
});
