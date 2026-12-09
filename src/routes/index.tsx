import { createFileRoute } from "@tanstack/react-router";
import { ClinicPage } from "@/components/clinic/ClinicPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consultorio Dental Molar 360 | Miraflores, Lima" },
      { name: "description", content: "Odontología integral y estética dental en Miraflores. Agenda tu cita en Consultorio Dental Molar 360." },
      { property: "og:title", content: "Consultorio Dental Molar 360 | Miraflores, Lima" },
      { property: "og:description", content: "Odontología integral y estética dental en Miraflores. Agenda tu cita en Consultorio Dental Molar 360." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClinicPage,
});