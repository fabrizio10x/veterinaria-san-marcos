import {
  Baby,
  HeartPulse,
  Leaf,
  Puzzle,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export interface Specialty {
  name: string;
  description: string;
  icon: LucideIcon;
}

export const specialties: Specialty[] = [
  {
    name: "Ortodoncia",
    description: "Alinea tus dientes y mejora tu mordida con un plan claro, cómodo y pensado para tu estilo de vida.",
    icon: Smile,
  },
  {
    name: "Estética Dental",
    description: "Diseño de sonrisa y blanqueamiento para lucir una sonrisa luminosa y natural, en armonía con tu rostro.",
    icon: Sparkles,
  },
  {
    name: "Rehabilitación Oral",
    description: "Recupera la función, la comodidad y la confianza al masticar y sonreír.",
    icon: ShieldCheck,
  },
  {
    name: "Prótesis Dentales",
    description: "Reemplaza piezas perdidas con soluciones a medida que se ven y se sienten naturales.",
    icon: Puzzle,
  },
  {
    name: "Endodoncia",
    description: "Tratamiento de conductos para aliviar el dolor y conservar tu diente natural.",
    icon: HeartPulse,
  },
  {
    name: "Periodoncia",
    description: "Cuidamos tus encías, la base de una sonrisa sana y duradera.",
    icon: Leaf,
  },
  {
    name: "Cirugía Dental",
    description: "Extracción de muelas de juicio y procedimientos quirúrgicos con precisión y cuidado.",
    icon: Stethoscope,
  },
  {
    name: "Odontopediatría",
    description: "Un ambiente amable para que los más pequeños pierdan el miedo al dentista.",
    icon: Baby,
  },
];

export const navLinks = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Antes/Después", href: "#antes-despues" },
  { label: "Equipo", href: "#equipo" },
  { label: "Proceso", href: "#proceso" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Ubicación", href: "#ubicacion" },
];

export const testimonials = [
  {
    quote: "Atención muy cálida y el consultorio impecable. Me explicaron todo con paciencia.",
    author: "Paciente de Miraflores",
    initials: "PM",
  },
  {
    quote: "Llegué con un dolor fuerte y me atendieron con rapidez y profesionalismo.",
    author: "Paciente de urgencia",
    initials: "PU",
  },
  {
    quote: "Mi hijo perdió el miedo al dentista. Se nota la dedicación de los doctores.",
    author: "Madre de paciente",
    initials: "MP",
  },
];

export const clinicSteps = [
  {
    title: "Reserva en minutos",
    description: "Elige especialidad, día y turno, o escríbenos si es una urgencia.",
  },
  {
    title: "Evaluación con cámara intraoral",
    description: "Ves tu diagnóstico en pantalla, con total claridad.",
  },
  {
    title: "Plan a tu medida",
    description: "Te explicamos opciones y tiempos para que decidas con tranquilidad.",
  },
];

export const clinicDoctors = [
  {
    initials: "MD",
    name: "Dra. Marleny de la Cruz",
    role: "Cirujano Dentista",
    specialty: "Atención integral, estética y rehabilitación oral",
    bio: "Trato cercano y explicaciones claras en cada paso, para que te sientas segura y seguro durante todo tu tratamiento.",
  },
  {
    initials: "RF",
    name: "Dr. Richar Flores Curo",
    role: "Cirujano Dentista",
    specialty: "Procedimientos clínicos y quirúrgicos",
    bio: "Precisión, seguridad y cuidado en cada tratamiento, con una comunicación honesta sobre tus opciones.",
  },
];