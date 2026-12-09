import React, { useState, useEffect, useRef } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Gift,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  PawPrint,
  PhoneCall,
  Scissors,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Sun,
  Sunset,
  Zap,
} from "lucide-react";

interface HeroSlide {
  url: string;
  alt: string;
  tag: string;
}

type PetSpecies = "Perros" | "Gatos" | "Conejos y Roedores" | "Aves y Exóticos";

type BookingPetOption = "Perro" | "Gato" | "Conejo / Ave" | "Otra mascota";

type NeedId = "chequeo" | "grooming" | "imagenes" | "urgencia" | "petshop";

type BranchId = "san-juan" | "miguel-iglesias" | "pamplona";

interface ClinicBranch {
  id: BranchId;
  shortName: string;
  fullName: string;
  badge: string;
  is24h: boolean;
  hasFreeConsult: boolean;
  address: string;
  reference: string;
  phoneDisplay: string;
  waNumber: string;
  mapQuery: string;
}

interface NeedDetail {
  id: NeedId;
  label: string;
  intakeService: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  includes: string[];
  vetTip: string;
}

interface TeamPerson {
  initials: string;
  name: string;
  role: string;
  detail: string;
  ringClass: string;
  bgClass: string;
  badgeText: string;
}

interface BubbleCounterProps {
  end: number;
  suffix?: string;
  title: string;
  subtitle: string;
  bubbleStyle: string;
  accentColor: string;
  duration?: number;
}

const WA_MAIN = "51922943844";

const RAPPI_URL =
  "https://www.rappi.com.pe/tiendas/41082-clnicaveterinariasanmarcos-mt-nc";

const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: "san-juan",
    shortName: "Sede Principal San Juan 981 (24h)",
    fullName: "Sede Principal · Atención 24 Horas",
    badge: "Atención 24 Horas",
    is24h: true,
    hasFreeConsult: false,
    address: "Av. San Juan 981, San Juan de Miraflores, Lima, Perú",
    reference: "Frente a Rústica",
    phoneDisplay: "+51 922 943 844",
    waNumber: "51922943844",
    mapQuery: "Av. San Juan 981, San Juan de Miraflores, Lima, Perú",
  },
  {
    id: "miguel-iglesias",
    shortName: "Sede Miguel Iglesias (Consulta Gratis)",
    fullName: "Sede Miguel Iglesias",
    badge: "✨ Consulta Veterinaria Gratis",
    is24h: false,
    hasFreeConsult: true,
    address: "Av. Miguel Iglesias 608, San Juan de Miraflores, Lima, Perú",
    reference: "San Juan de Miraflores",
    phoneDisplay: "906 529 012",
    waNumber: "51906529012",
    mapQuery: "Av. Miguel Iglesias 608, San Juan de Miraflores, Lima, Perú",
  },
  {
    id: "pamplona",
    shortName: "Sede Pamplona (Consulta Gratis)",
    fullName: "Sede Pamplona · Paradero 13",
    badge: "✨ Consulta Veterinaria Gratis",
    is24h: false,
    hasFreeConsult: true,
    address: "Av. San Juan, Paradero 13 (Pamplona), San Juan de Miraflores, Lima",
    reference: "Paradero 13 · Pamplona",
    phoneDisplay: "908 738 226",
    waNumber: "51908738226",
    mapQuery: "Av. San Juan Paradero 13 Pamplona, San Juan de Miraflores, Lima",
  },
];

const MAIN_ADDRESS = "Av. San Juan 981, San Juan de Miraflores, Lima, Perú";

const GOOGLE_MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  MAIN_ADDRESS
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const HERO_SLIDES: HeroSlide[] = [
  {
    url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=2200&q=85",
    alt: "Perro feliz y saludable a todo color",
    tag: "Casi 40 años de experiencia salvando vidas",
  },
  {
    url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=2200&q=85",
    alt: "Gato atento y saludable recibiendo cuidado especializado",
    tag: "Medicina Felina y Animales Menores",
  },
  {
    url: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=2200&q=85",
    alt: "Conejo saludable en atención veterinaria especializada",
    tag: "Atención Integral para Conejos, Aves y Exóticos",
  },
  {
    url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2200&q=85",
    alt: "Mascotas felices disfrutando de bienestar y vitalidad",
    tag: "3 Sedes en SJM · Urgencias 24h y Consulta Gratis",
  },
];

const TRIAGE_DATA: Record<PetSpecies, Record<NeedId, NeedDetail>> = {
  Perros: {
    chequeo: {
      id: "chequeo",
      label: "Chequeo / Vacunas",
      intakeService: "Consulta Médica",
      badgeColor: "bg-emerald-100 text-emerald-800",
      title: "Consulta Canina Integral y Vacunación",
      subtitle:
        "¡Aprovecha Consulta Veterinaria Gratis en sedes Miguel Iglesias y Pamplona!",
      includes: [
        "Evaluación clínica completa: corazón, pulmones, piel, oídos y peso",
        "Calendario de vacunas (Séxtuple, Rabia, Bordetella) y desparasitación",
        "Control geriátrico y asesoría nutricional personalizada",
      ],
      vetTip:
        "Trae su cartilla de vacunación anterior para actualizar su esquema sin repetir dosis.",
    },
    grooming: {
      id: "grooming",
      label: "Baño & Corte",
      intakeService: "Baño / Grooming",
      badgeColor: "bg-amber-100 text-amber-800",
      title: "Spa Canino, Baño Medicado y Corte de Raza",
      subtitle: "Estética dermatológica con manejo paciente y sin estrés.",
      includes: [
        "Baño con agua temperada y dermocosmética hipoalergénica o medicada",
        "Corte de raza a tijera/máquina, rebaje higiénico y desenredado",
        "Limpieza de oídos, corte de uñas y despeje plantar",
      ],
      vetTip:
        "Un baño cada 3 a 4 semanas mantiene su barrera cutánea protegida contra alergias y pulgas.",
    },
    imagenes: {
      id: "imagenes",
      label: "Ecografía / Rayos X",
      intakeService: "Ecografía / Rayos X",
      badgeColor: "bg-sky-100 text-sky-800",
      title: "Diagnóstico por Imágenes Canino de Alta Nitidez",
      subtitle: "Resultados rápidos en nuestras sedes para decisiones oportunas.",
      includes: [
        "Ecografía abdominal completa y seguimiento gestacional",
        "Radiografía digital de columna, cadera, extremidades y tórax",
        "Informe médico detallado para tratamiento inmediato",
      ],
      vetTip:
        "Para ecografías abdominales programadas se recomienda 8 horas de ayuno sólido.",
    },
    urgencia: {
      id: "urgencia",
      label: "Urgencia 24h",
      intakeService: "Urgencia 24h",
      badgeColor: "bg-rose-100 text-rose-800",
      title: "Atención Canina de Emergencias 24/7 · Sede San Juan 981",
      subtitle: "Respuesta clínica inmediata los 365 días del año frente a Rústica.",
      includes: [
        "Triaje prioritario ante intoxicaciones, atropellos o traumatismos",
        "Fluidoterapia intravenosa, oxigenoterapia y control del dolor",
        "Soporte diagnóstico inmediato con ecografía y radiografía",
      ],
      vetTip:
        "Si ingirió algo tóxico o tiene dificultad para respirar, acude de inmediato a Av. San Juan 981 (24h).",
    },
    petshop: {
      id: "petshop",
      label: "Pet Shop",
      intakeService: "Consulta Médica",
      badgeColor: "bg-orange-100 text-orange-800",
      title: "Pet Shop Canino con Delivery Inmediato vía Rappi",
      subtitle:
        "Alimento medicado y comercial (Canbo, Pro Plan), antipulgas y accesorios.",
      includes: [
        "Alimento medicado y comercial de líneas líderes: Canbo, Pro Plan y más",
        "Antipulgas orales y tópicos originales: Nexgard, Proteggo y pipetas",
        "Accesorios, higiene dental y delivery inmediato directo a tu puerta vía Rappi",
      ],
      vetTip:
        "Pide su alimento Canbo o Pro Plan y antipulgas Nexgard o Proteggo desde nuestra tienda oficial en Rappi.",
    },
  },
  Gatos: {
    chequeo: {
      id: "chequeo",
      label: "Chequeo / Vacunas",
      intakeService: "Consulta Médica",
      badgeColor: "bg-emerald-100 text-emerald-800",
      title: "Medicina Felina Especializada y Vacunación",
      subtitle:
        "¡Aprovecha Consulta Veterinaria Gratis en sedes Miguel Iglesias y Pamplona!",
      includes: [
        "Manejo sin estrés con baja manipulación y ambiente tranquilo",
        "Vacunación Triple Felina, Leucemia, Rabia y control antiparasitario",
        "Descarte preventivo renal, urinario y dental en gatos adultos",
      ],
      vetTip:
        "Trasládalo siempre en transportadora rígida cubierta con una manta con su olor familiar.",
    },
    grooming: {
      id: "grooming",
      label: "Baño & Corte",
      intakeService: "Baño / Grooming",
      badgeColor: "bg-amber-100 text-amber-800",
      title: "Grooming Felino Delicado y Deslanado",
      subtitle: "Cuidado especializado de pelaje corto y largo sin traumas.",
      includes: [
        "Cepillado profundo y deslanado para reducir bolas de pelo",
        "Baño seco o con agua tibia usando productos seguros para felinos",
        "Corte de puntas de uñas y limpieza delicada de ojos y oídos",
      ],
      vetTip:
        "El cepillado profesional periódico evita nudos dolorosos en razas de pelo largo.",
    },
    imagenes: {
      id: "imagenes",
      label: "Ecografía / Rayos X",
      intakeService: "Ecografía / Rayos X",
      badgeColor: "bg-sky-100 text-sky-800",
      title: "Ecografía y Radiología Felina de Precisión",
      subtitle: "Evaluación no invasiva de vías urinarias, abdomen y tórax.",
      includes: [
        "Ecografía renal, vesical y abdominal de alta resolución",
        "Radiografía torácica y ortopédica de baja exposición",
        "Diagnóstico oportuno sin necesidad de traslados externos",
      ],
      vetTip:
        "En gatos con dificultad al orinar, una ecografía rápida permite actuar a tiempo.",
    },
    urgencia: {
      id: "urgencia",
      label: "Urgencia 24h",
      intakeService: "Urgencia 24h",
      badgeColor: "bg-rose-100 text-rose-800",
      title: "Emergencias Felinas 24 Horas · Sede San Juan 981",
      subtitle: "Atención crítica inmediata para obstrucciones, caídas o crisis.",
      includes: [
        "Atención urgente de obstrucción uretral felina y cuadros respiratorios",
        "Estabilización por caídas de altura o intoxicación con plantas/fármacos",
        "Monitoreo continuo en ambiente silencioso",
      ],
      vetTip:
        "Si tu gato entra muchas veces al arenero sin poder orinar, es una urgencia médica inmediata.",
    },
    petshop: {
      id: "petshop",
      label: "Pet Shop",
      intakeService: "Consulta Médica",
      badgeColor: "bg-orange-100 text-orange-800",
      title: "Pet Shop Felino con Delivery Inmediato vía Rappi",
      subtitle:
        "Alimento medicado y comercial (Canbo, Pro Plan), antipulgas y accesorios.",
      includes: [
        "Alimento medicado urinario y comercial para gatos: Canbo y Pro Plan",
        "Antipulgas y desparasitantes felinos originales (líneas Nexgard / Proteggo)",
        "Arenas, accesorios y envío rápido hasta tu domicilio por Rappi",
      ],
      vetTip:
        "Nunca apliques antipulgas de perro en un gato; encuentra los productos adecuados para felinos en nuestra tienda Rappi.",
    },
  },
  "Conejos y Roedores": {
    chequeo: {
      id: "chequeo",
      label: "Chequeo / Vacunas",
      intakeService: "Consulta Médica",
      badgeColor: "bg-emerald-100 text-emerald-800",
      title: "Consulta Preventiva y Revisión Dental para Lagomorfos y Roedores",
      subtitle:
        "Evaluación especializada para conejos, cobayos (cuyes), hámsteres y erizos.",
      includes: [
        "Revisión odontológica de incisivos y molares de crecimiento continuo",
        "Auscultación cardiorrespiratoria, palpación digestiva y control de peso",
        "Desparasitación externa/interna segura y guía de dieta rica en heno",
      ],
      vetTip:
        "Los dientes de los conejos y cobayos crecen toda la vida; una revisión cada 6 meses evita sobrecrecimiento dental.",
    },
    grooming: {
      id: "grooming",
      label: "Baño & Corte",
      intakeService: "Baño / Grooming",
      badgeColor: "bg-amber-100 text-amber-800",
      title: "Corte de Uñas, Deslanado y Limpieza Higiénica",
      subtitle:
        "Cuidado estético en seco sin inmersión en agua para evitar estrés o hipotermia.",
      includes: [
        "Corte anatómico de uñas evitando la vena interna",
        "Cepillado suave, retiro de mudas y despeje higiénico en razas Angora/Cabeza de León",
        "Limpieza delicada de glándulas y revisión de almohadillas plantares",
      ],
      vetTip:
        "Los conejos no deben bañarse con agua como los perros; realizamos higiene en seco y corte de uñas seguro.",
    },
    imagenes: {
      id: "imagenes",
      label: "Ecografía / Rayos X",
      intakeService: "Ecografía / Rayos X",
      badgeColor: "bg-sky-100 text-sky-800",
      title: "Radiografía Dental, Ósea y Ecografía Abdominal",
      subtitle: "Diagnóstico oportuno de estasis gastrointestinal y raíces dentales.",
      includes: [
        "Radiografía de cráneo y raíces dentales para descartar abscesos",
        "Placas de tránsito digestivo ante sospecha de bolas de pelo o gases",
        "Ecografía abdominal y reproductiva de alta precisión",
      ],
      vetTip:
        "Ante disminución de apetito o heces muy pequeñas, una placa rápida permite tratar la estasis a tiempo.",
    },
    urgencia: {
      id: "urgencia",
      label: "Urgencia 24h",
      intakeService: "Urgencia 24h",
      badgeColor: "bg-rose-100 text-rose-800",
      title: "Urgencias 24h para Conejos y Pequeños Mamíferos",
      subtitle: "Estabilización térmica, hidratación y soporte digestivo inmediato.",
      includes: [
        "Atención urgente de estasis gastrointestinal (dejar de comer o defecar)",
        "Control de temperatura, fluidoterapia subcutánea/intravenosa y analgesia",
        "Manejo de golpes de calor, fracturas o cuadros respiratorios agudos",
      ],
      vetTip:
        "Si un conejo o cobayo deja de comer por más de 8 a 12 horas, requiere atención veterinaria urgente.",
    },
    petshop: {
      id: "petshop",
      label: "Pet Shop",
      intakeService: "Consulta Médica",
      badgeColor: "bg-orange-100 text-orange-800",
      title: "Pet Shop y Accesorios con Delivery Inmediato vía Rappi",
      subtitle:
        "Alimentos especializados, antiparasitarios y accesorios con entrega rápida.",
      includes: [
        "Alimento balanceado, heno y suplementos nutricionales seleccionados",
        "Protección antiparasitaria segura y productos de higiene sin estrés",
        "Accesorios y pedidos con delivery inmediato a través de nuestra tienda en Rappi",
      ],
      vetTip:
        "El 80% de la dieta diaria de un conejo o cobayo debe ser heno fresco para desgastar sus muelas.",
    },
  },
  "Aves y Exóticos": {
    chequeo: {
      id: "chequeo",
      label: "Chequeo / Vacunas",
      intakeService: "Consulta Médica",
      badgeColor: "bg-emerald-100 text-emerald-800",
      title: "Medicina Aviar y de Mascotas No Convencionales",
      subtitle:
        "Evaluación clínica para periquitos, agapornis, ninfas, loros, tortugas y reptiles.",
      includes: [
        "Examen físico completo: plumaje, pico, quilla pectoral, sacos aéreos y cloaca",
        "Control coproparasitológico y desparasitación dosificada por gramo de peso",
        "Asesoría en fotoperiodo, temperatura, humedad y nutrición específica",
      ],
      vetTip:
        "Las aves ocultan signos de enfermedad; si notas plumaje erizado o duerme en el fondo de la jaula, tráela pronto.",
    },
    grooming: {
      id: "grooming",
      label: "Baño & Corte",
      intakeService: "Baño / Grooming",
      badgeColor: "bg-amber-100 text-amber-800",
      title: "Recorte Técnico de Uñas, Pico y Plumaje de Vuelo",
      subtitle: "Procedimiento seguro con sujeción especializada libre de estrés.",
      includes: [
        "Corte preciso de uñas afiladas para evitar enganches en perchas",
        "Limado o corrección estética de sobrecrecimiento leve de pico",
        "Recorte selectivo y simétrico de plumas primarias de vuelo (a solicitud)",
      ],
      vetTip:
        "Un recorte mal hecho de plumas puede provocar caídas bruscas; déjalo siempre en manos especializadas.",
    },
    imagenes: {
      id: "imagenes",
      label: "Ecografía / Rayos X",
      intakeService: "Ecografía / Rayos X",
      badgeColor: "bg-sky-100 text-sky-800",
      title: "Radiología y Diagnóstico por Imágenes en Aves y Reptiles",
      subtitle: "Evaluación interna precisa sin procedimientos invasivos.",
      includes: [
        "Radiografía de cuerpo entero para detectar retención de huevos o metales",
        "Evaluación respiratoria de sacos aéreos, pulmones y densidad ósea",
        "Ecografía celómica en reptiles y aves de mediano/gran porte",
      ],
      vetTip:
        "En hembras que pujan sin lograr poner huevo, una radiografía inmediata guía el tratamiento seguro.",
    },
    urgencia: {
      id: "urgencia",
      label: "Urgencia 24h",
      intakeService: "Urgencia 24h",
      badgeColor: "bg-rose-100 text-rose-800",
      title: "Emergencias 24h para Aves y Animales Exóticos",
      subtitle: "Soporte crítico inmediato con oxigenoterapia y control térmico.",
      includes: [
        "Estabilización ante dificultad respiratoria, traumatismos o hemorragias de pluma",
        "Atención de retención de huevos y cuadros digestivos agudos",
        "Ambiente calefaccionado y oxigenación controlada",
      ],
      vetTip:
        "Traslada a tu ave en una caja ventilada, tibia y a media luz para reducir el estrés durante el viaje.",
    },
    petshop: {
      id: "petshop",
      label: "Pet Shop",
      intakeService: "Consulta Médica",
      badgeColor: "bg-orange-100 text-orange-800",
      title: "Pet Shop y Suplementos con Delivery Inmediato vía Rappi",
      subtitle:
        "Nutrición especializada, calcio, vitaminas y accesorios con envío rápido.",
      includes: [
        "Alimentos extruidos, suplementos de calcio, vitamina D3 y electrolitos",
        "Antiparasitarios y productos de higiene seguros para especies exóticas",
        "Accesorios y compras con delivery inmediato desde nuestra tienda oficial en Rappi",
      ],
      vetTip:
        "Evita dietas basadas únicamente en semillas de girasol; predisponen a hígado graso en aves.",
    },
  },
};

const NEED_OPTIONS: { id: NeedId; label: string }[] = [
  { id: "chequeo", label: "Chequeo / Vacunas" },
  { id: "grooming", label: "Baño & Corte" },
  { id: "imagenes", label: "Ecografía / Rayos X" },
  { id: "urgencia", label: "Urgencia 24h" },
  { id: "petshop", label: "Pet Shop" },
];

const CLINICAL_TEAM: TeamPerson[] = [
  {
    initials: "MV",
    name: "Médico Veterinario Fundador",
    role: "Dirección Médica · Casi 40 años de experiencia",
    detail: "Trayectoria salvando vidas · Medicina Clínica y Cirugía",
    ringClass: "ring-emerald-500",
    bgClass: "bg-emerald-50 text-emerald-800",
    badgeText: "Dirección Médica",
  },
  {
    initials: "KN",
    name: "Dra. Kelly Núñez del Prado",
    role: "Médico Veterinario · C.M.V.P. 12945",
    detail: "Especialista en Medicina General y Felina",
    ringClass: "ring-teal-500",
    bgClass: "bg-teal-50 text-teal-800",
    badgeText: "C.M.V.P. 12945",
  },
  {
    initials: "JP",
    name: "Bach. Jacqueline Pomasoncco Villegas",
    role: "Equipo Médico Veterinario",
    detail: "Medicina Veterinaria · Univ. Ricardo Palma",
    ringClass: "ring-sky-500",
    bgClass: "bg-sky-50 text-sky-800",
    badgeText: "Univ. Ricardo Palma",
  },
  {
    initials: "JO",
    name: "Jaff Ochoa",
    role: "Especialista en Grooming y Estilo",
    detail: "Baño dermatológico y estética canina/felina",
    ringClass: "ring-amber-400",
    bgClass: "bg-amber-50 text-amber-800",
    badgeText: "Grooming & Estilo",
  },
  {
    initials: "FB",
    name: "Fanny Berna",
    role: "Especialista en Grooming y Estilo",
    detail: "Corte de raza, cuidado de manto y bienestar",
    ringClass: "ring-amber-400",
    bgClass: "bg-amber-50 text-amber-800",
    badgeText: "Grooming & Estilo",
  },
];

const ADMIN_TEAM: TeamPerson[] = [
  {
    initials: "AG",
    name: "Arturo Gutiérrez",
    role: "Equipo Administrativo",
    detail: "Gestión operativa y atención al cliente",
    ringClass: "ring-slate-300",
    bgClass: "bg-slate-100 text-slate-700",
    badgeText: "Administración",
  },
  {
    initials: "HM",
    name: "Haydeé Medina Reyes",
    role: "Equipo Administrativo",
    detail: "Coordinación clínica y recepción",
    ringClass: "ring-slate-300",
    bgClass: "bg-slate-100 text-slate-700",
    badgeText: "Administración",
  },
  {
    initials: "MM",
    name: "Marino Miranda González",
    role: "Equipo Administrativo",
    detail: "Soporte operativo y logística",
    ringClass: "ring-slate-300",
    bgClass: "bg-slate-100 text-slate-700",
    badgeText: "Administración",
  },
];

function BubbleCounter({
  end,
  suffix = "",
  title,
  subtitle,
  bubbleStyle,
  accentColor,
  duration = 1500,
}: BubbleCounterProps) {
  const [count, setCount] = useState<number>(0);
  const [started, setStarted] = useState<boolean>(false);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = bubbleRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let rafId: number;
    let startTimestamp: number | null = null;

    const tick = (timestamp: number): void => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCount(end);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [started, end, duration]);

  return (
    <div
      ref={bubbleRef}
      className={`p-8 sm:p-10 transition-transform duration-500 hover:-translate-y-1.5 shadow-sm ${bubbleStyle}`}
    >
      <p
        className={`text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums ${accentColor}`}
      >
        {count}
        <span>{suffix}</span>
      </p>
      <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

export function VetClinicPage() {
  // Hero rotativo cada 4 segundos
  const [heroIndex, setHeroIndex] = useState<number>(0);

  // Triaje interactivo (4 categorías de mascotas + Burbujas de necesidad)
  const [selectedSpecies, setSelectedSpecies] = useState<PetSpecies>("Perros");
  const [selectedNeed, setSelectedNeed] = useState<NeedId>("chequeo");

  // Agendador rápido en 3 pasos conectado a WhatsApp y sede elegida
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [selectedBranchId, setSelectedBranchId] =
    useState<BranchId>("miguel-iglesias");
  const [bookingService, setBookingService] =
    useState<string>("Consulta Médica");
  const [bookingPet, setBookingPet] = useState<BookingPetOption>("Perro");
  const [bookingShift, setBookingShift] = useState<string>("Mañana");
  const [ownerName, setOwnerName] = useState<string>("");
  const [petName, setPetName] = useState<string>("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev: number) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const waLink = (msg: string, phoneNumber: string = WA_MAIN): string =>
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;

  const mapsSearchUrl = (query: string): string =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      query
    )}`;

  const scrollToSection = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const mapSpeciesToBookingPet = (species: PetSpecies): BookingPetOption => {
    switch (species) {
      case "Perros":
        return "Perro";
      case "Gatos":
        return "Gato";
      case "Conejos y Roedores":
      case "Aves y Exóticos":
        return "Conejo / Ave";
    }
  };

  const handleReserveFromTriage = (
    species: PetSpecies,
    intakeService: string
  ): void => {
    setBookingPet(mapSpeciesToBookingPet(species));
    setBookingService(intakeService);
    if (intakeService === "Urgencia 24h") {
      setSelectedBranchId("san-juan");
      setBookingShift("Inmediato");
    }
    setBookingStep(1);
    scrollToSection("agendador");
  };

  const handleQuickFreeConsult = (branchId: BranchId): void => {
    setSelectedBranchId(branchId);
    setBookingService("Consulta Médica");
    setBookingStep(2);
    scrollToSection("agendador");
  };

  const currentBranch: ClinicBranch =
    CLINIC_BRANCHES.find((b: ClinicBranch) => b.id === selectedBranchId) ||
    CLINIC_BRANCHES[0];

  const buildWhatsAppBookingText = (): string => {
    const tutor = ownerName.trim() || "Dueño / Tutor";
    const petLabel = petName.trim()
      ? `${bookingPet} (Nombre: ${petName.trim()})`
      : bookingPet;

    return [
      "¡Hola Clínica Veterinaria San Marcos! Quisiera reservar una atención:",
      "",
      `• Sede elegida: ${currentBranch.shortName}`,
      `• Servicio elegido: ${bookingService}`,
      `• Tipo de mascota: ${petLabel}`,
      `• Turno preferido: ${bookingShift}`,
      `• Nombre del dueño: ${tutor}`,
      "",
      "Quedo atento a su confirmación de horario. ¡Muchas gracias!",
    ].join("\n");
  };

  const renderNeedIcon = (id: NeedId, active: boolean) => {
    const cls = active ? "w-5 h-5 text-white" : "w-5 h-5 text-emerald-700";
    switch (id) {
      case "chequeo":
        return <Stethoscope className={cls} />;
      case "grooming":
        return <Scissors className={cls} />;
      case "imagenes":
        return <Activity className={cls} />;
      case "urgencia":
        return (
          <ShieldAlert
            className={active ? "w-5 h-5 text-white" : "w-5 h-5 text-rose-500"}
          />
        );
      case "petshop":
        return (
          <ShoppingBag
            className={active ? "w-5 h-5 text-white" : "w-5 h-5 text-orange-500"}
          />
        );
    }
  };

  const getSpeciesBadgeText = (species: PetSpecies): string => {
    switch (species) {
      case "Perros":
        return "🐶 Atención para Perros";
      case "Gatos":
        return "🐱 Atención para Gatos";
      case "Conejos y Roedores":
        return "🐰 Conejos y Roedores";
      case "Aves y Exóticos":
        return "🦜 Aves y Exóticos";
    }
  };

  const activeTriageDetail: NeedDetail =
    TRIAGE_DATA[selectedSpecies][selectedNeed];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      <style>{`
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        @keyframes fadeScale {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        .animate-float-slow {
          animation: floatSlow 5s ease-in-out infinite;
        }
        .animate-fade-scale {
          animation: fadeScale 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      {/* 1. BARRA SUPERIOR (HEADER) 100% BLANCA PARA SU LOGO ORIGINAL + PET SHOP / RAPPI */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src="/logo-sanmarcos.png"
              alt="Clínica Veterinaria San Marcos"
              className="h-11 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-tight">
                Clínica Veterinaria San Marcos
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 tracking-wide">
                Casi 40 años · 3 Sedes en San Juan de Miraflores
              </span>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => scrollToSection("triaje")}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Servicios
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("trayectoria")}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Trayectoria
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("equipo")}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Equipo Médico
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("agendador")}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Agendar Cita
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              3 Sedes
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={RAPPI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-3.5 sm:px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-orange-600" />
              <span className="hidden sm:inline">Pet Shop / Rappi</span>
              <span className="sm:hidden">Rappi</span>
            </a>

            <a
              href={waLink(
                "¡URGENCIA VETERINARIA 24H! Necesito atención inmediata en la Sede Principal Av. San Juan 981 (Frente a Rústica).",
                WA_MAIN
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-md shadow-rose-500/25 transition-all"
            >
              <span className="h-2 w-2 rounded-full bg-white animate-ping" />
              <span>Emergencias 24h</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. PORTADA (HERO) CON FOTOS ROTATIVAS NÍTIDAS A TODO COLOR Y PROMO CONSULTA GRATIS */}
      <section
        id="inicio"
        className="relative min-h-[88vh] flex items-center overflow-hidden bg-slate-900 border-b border-slate-100"
      >
        {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
          <img
            key={slide.url}
            src={slide.url}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover object-right md:object-center transition-opacity duration-1000 ${
              index === heroIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Degradado suave en móvil y direccional en escritorio */}
        <div className="absolute inset-0 bg-white/80 md:bg-transparent md:bg-gradient-to-r md:from-white/95 md:via-white/75 md:to-transparent" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-22 w-full">
          <div className="max-w-xl lg:max-w-2xl">
            {/* Banner / Badge destacado de Promoción Consulta Veterinaria Gratis */}
            <div className="animate-float-slow inline-flex flex-wrap items-center gap-2 bg-gradient-to-r from-amber-100 via-amber-50 to-emerald-50 backdrop-blur-sm border border-amber-300/80 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold text-amber-950 shadow-md mb-5">
              <span>
                ✨ Consulta Veterinaria Gratis en sedes Miguel Iglesias y Pamplona
              </span>
              <button
                type="button"
                onClick={() => handleQuickFreeConsult("miguel-iglesias")}
                className="underline text-emerald-700 hover:text-emerald-900 ml-1 cursor-pointer"
              >
                Reservar →
              </button>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-extrabold tracking-tight text-slate-900 leading-[1.06]">
              Casi 40 años de experiencia{" "}
              <span className="text-emerald-600">salvando vidas.</span>
            </h1>

            <p className="mt-5 text-base sm:text-xl text-slate-800 leading-relaxed font-medium max-w-xl">
              Atención veterinaria integral para perros, gatos, conejos, aves y
              exóticos. Contamos con 3 sedes en San Juan de Miraflores y
              atención de emergencias las 24 horas.
            </p>

            {/* Píldoras flotantes de sedes y horarios */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-rose-200 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-rose-700 shadow-sm">
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                <span>Sede Principal Av. San Juan 981 · 24 Horas</span>
              </div>

              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-slate-200 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-800 shadow-sm">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Lun–Sáb 8:30am–8pm · Dom 9am–4pm</span>
              </div>
            </div>

            {/* Botones píldora (rounded-full) */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("agendador")}
                className="group inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-sm sm:text-base font-bold shadow-xl shadow-emerald-600/25 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                Agendar Cita Rápida
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={waLink(
                  "¡EMERGENCIA 24H! Necesito atención veterinaria inmediata en Av. San Juan 981 (Frente a Rústica).",
                  WA_MAIN
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full text-sm sm:text-base font-bold shadow-xl shadow-rose-500/25 transition-all"
              >
                <ShieldAlert className="w-5 h-5" />
                Emergencia 24h
              </a>
            </div>

            {/* Indicadores interactivos discretos del carrusel */}
            <div className="mt-9 flex items-center gap-2.5">
              {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
                <button
                  key={slide.url}
                  type="button"
                  onClick={() => setHeroIndex(index)}
                  aria-label={`Ver fotografía ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer shadow-sm ${
                    index === heroIndex
                      ? "w-10 bg-emerald-600"
                      : "w-2.5 bg-slate-400/70 hover:bg-emerald-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN 1: TRIAJE INTERACTIVO PARA TODO TIPO DE MASCOTAS (4 ESPECIES) */}
      <section id="triaje" className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <PawPrint className="w-3.5 h-3.5" />
              Atención Multiespecie
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Triaje Interactivo de Mascotas
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Atendemos con dedicación a todo tipo de engreídos. Elige su
              especie y toca el servicio que necesitas hoy.
            </p>
          </div>

          {/* Paso A: 4 opciones circulares con foto e ícono claro */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 max-w-4xl mx-auto">
            {(
              [
                {
                  species: "Perros" as PetSpecies,
                  emoji: "🐶",
                  label: "Perros",
                  img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80",
                },
                {
                  species: "Gatos" as PetSpecies,
                  emoji: "🐱",
                  label: "Gatos",
                  img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
                },
                {
                  species: "Conejos y Roedores" as PetSpecies,
                  emoji: "🐰",
                  label: "Conejos y Roedores",
                  img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=400&q=80",
                },
                {
                  species: "Aves y Exóticos" as PetSpecies,
                  emoji: "🦜",
                  label: "Aves y Exóticos",
                  img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80",
                },
              ] as const
            ).map((item) => {
              const isSelected = selectedSpecies === item.species;
              return (
                <button
                  key={item.species}
                  type="button"
                  onClick={() => setSelectedSpecies(item.species)}
                  className="group flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
                >
                  <div
                    className={`relative h-24 w-24 sm:h-32 sm:w-32 rounded-full p-1.5 transition-all duration-300 ${
                      isSelected
                        ? "bg-gradient-to-tr from-emerald-500 to-teal-400 scale-105 shadow-xl shadow-emerald-500/25"
                        : "bg-slate-200 hover:bg-emerald-300 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.img}
                      alt={item.label}
                      className="w-full h-full object-cover rounded-full border-4 border-white"
                    />
                    <span className="absolute -bottom-1 -right-1 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white shadow-md flex items-center justify-center text-lg sm:text-xl">
                      {item.emoji}
                    </span>
                  </div>
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold text-center transition-colors ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Paso B: Burbujas interactivas de necesidades */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {NEED_OPTIONS.map((need) => {
              const active = selectedNeed === need.id;
              const isUrgency = need.id === "urgencia";
              const isPetShop = need.id === "petshop";
              return (
                <button
                  key={need.id}
                  type="button"
                  onClick={() => setSelectedNeed(need.id)}
                  className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm ${
                    active
                      ? isUrgency
                        ? "bg-rose-500 text-white scale-105 shadow-lg shadow-rose-500/25"
                        : isPetShop
                        ? "bg-orange-500 text-white scale-105 shadow-lg shadow-orange-500/25"
                        : "bg-emerald-600 text-white scale-105 shadow-lg shadow-emerald-600/25"
                      : "bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200"
                  }`}
                >
                  {renderNeedIcon(need.id, active)}
                  <span>{need.label}</span>
                </button>
              );
            })}
          </div>

          {/* Paso C: Tarjeta flotante orgánica adaptada a la especie y servicio */}
          <div
            key={`${selectedSpecies}-${selectedNeed}`}
            className="animate-fade-scale mt-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-900/5 p-7 sm:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider ${activeTriageDetail.badgeColor}`}
                  >
                    {getSpeciesBadgeText(selectedSpecies)}
                  </span>
                  <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                    {activeTriageDetail.label}
                  </span>
                  {selectedNeed === "petshop" && (
                    <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-orange-500 text-white">
                      Delivery en Rappi
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {activeTriageDetail.title}
                </h3>

                <p
                  className={`mt-2 text-base sm:text-lg font-semibold ${
                    selectedNeed === "petshop"
                      ? "text-orange-600"
                      : "text-emerald-700"
                  }`}
                >
                  {activeTriageDetail.subtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeTriageDetail.includes.map((point: string) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span
                        className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                          selectedNeed === "petshop"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF9F6] rounded-[2rem] p-6 sm:p-8 border border-slate-100">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-3.5 py-1.5 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    Consejo del Veterinario
                  </div>
                  <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                    “{activeTriageDetail.vetTip}”
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  {selectedNeed === "petshop" ? (
                    <a
                      href={RAPPI_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-full text-sm font-bold shadow-lg shadow-orange-500/25 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Comprar en Tienda Rappi
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleReserveFromTriage(
                          selectedSpecies,
                          activeTriageDetail.intakeService
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-full text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
                    >
                      Reservar este servicio
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <a
                    href={waLink(
                      `Hola Clínica Veterinaria San Marcos, tengo una consulta para ${selectedSpecies} sobre: ${activeTriageDetail.title}.`,
                      WA_MAIN
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Preguntar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: NÚMEROS VIVOS EN BURBUJAS ORGÁNICAS (CONTADORES ANIMADOS: CASI 40 AÑOS) */}
      <section
        id="trayectoria"
        className="py-16 lg:py-24 bg-white border-y border-slate-100"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              Confianza que trasciende generaciones
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Casi 40 años de experiencia salvando vidas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
            {/* Burbuja 1: Menta suave */}
            <BubbleCounter
              end={39}
              suffix="+"
              title="Casi 40 años salvando vidas"
              subtitle="Décadas de trayectoria médica veterinaria en San Juan de Miraflores."
              bubbleStyle="bg-emerald-50/90 border border-emerald-200/70 rounded-[2.75rem] rounded-tl-[4rem]"
              accentColor="text-emerald-600"
              duration={1500}
            />

            {/* Burbuja 2: Coral suave */}
            <BubbleCounter
              end={24}
              suffix="/7"
              title="Atención de emergencias"
              subtitle="Sede Principal Av. San Juan 981 (Frente a Rústica) abierta las 24 horas."
              bubbleStyle="bg-rose-50/90 border border-rose-200/70 rounded-[2.75rem] rounded-br-[4rem]"
              accentColor="text-rose-500"
              duration={1300}
            />

            {/* Burbuja 3: Arena cálida */}
            <BubbleCounter
              end={3}
              title="Sedes en San Juan de Miraflores"
              subtitle="San Juan 981 (24h), Miguel Iglesias 608 y Pamplona Paradero 13."
              bubbleStyle="bg-amber-50/90 border border-amber-200/70 rounded-[2.75rem] rounded-tr-[4rem]"
              accentColor="text-amber-600"
              duration={1200}
            />
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: EQUIPO MÉDICO EN RETRATOS CIRCULARES MODERNOS */}
      <section id="equipo" className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              Vocación y Experiencia
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Manos expertas que aman lo que hacen
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Conoce a los médicos veterinarios, especialistas en grooming y
              equipo humano detrás de Clínica Veterinaria San Marcos.
            </p>
          </div>

          {/* Retratos Circulares del Equipo Clínico y Grooming */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {CLINICAL_TEAM.map((person: TeamPerson) => (
              <article
                key={person.name}
                className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div
                  className={`relative h-32 w-32 rounded-full ring-4 ${person.ringClass} ring-offset-4 ring-offset-white ${person.bgClass} flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                >
                  <span className="text-3xl font-extrabold tracking-tight">
                    {person.initials}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-75 mt-0.5">
                    Foto oficial
                  </span>
                </div>

                <span className="mt-6 px-3.5 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700">
                  {person.badgeText}
                </span>

                <h3 className="mt-3 text-xl font-extrabold text-slate-900 leading-snug">
                  {person.name}
                </h3>

                <p className="mt-1 text-sm font-bold text-emerald-700">
                  {person.role}
                </p>

                <p className="mt-2 text-xs sm:text-sm text-slate-500">
                  {person.detail}
                </p>
              </article>
            ))}
          </div>

          {/* Equipo Administrativo en píldoras circulares */}
          <div className="mt-14 bg-white rounded-[2.5rem] p-8 sm:p-10 border border-slate-100 shadow-sm">
            <div className="text-center mb-8">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">
                Atención y Coordinación en Sede
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                Equipo Administrativo
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADMIN_TEAM.map((admin: TeamPerson) => (
                <div
                  key={admin.name}
                  className="flex items-center gap-4 bg-[#FAF9F6] p-4 rounded-full border border-slate-200/70"
                >
                  <div className="h-16 w-16 rounded-full bg-white ring-2 ring-emerald-400 flex flex-col items-center justify-center shrink-0 text-slate-800">
                    <span className="font-extrabold text-base">
                      {admin.initials}
                    </span>
                    <span className="text-[8px] uppercase text-slate-400">
                      Foto
                    </span>
                  </div>
                  <div className="pr-3">
                    <p className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                      {admin.name}
                    </p>
                    <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                      {admin.role}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {admin.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: AGENDADOR RÁPIDO EN 3 PASOS (CON SELECCIÓN DE SEDE) + MAPA DE AV. SAN JUAN 981 */}
      <section
        id="agendador"
        className="py-20 lg:py-28 bg-gradient-to-b from-emerald-50/70 to-white border-t border-emerald-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Agendador Rápido en 3 Pasos */}
            <div className="lg:col-span-6 bg-white rounded-[2.5rem] border border-emerald-100 shadow-2xl shadow-emerald-950/5 p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5" />
                  Reserva por WhatsApp
                </span>
                <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-extrabold">
                  <Gift className="w-3.5 h-3.5 text-amber-600" />
                  ✨ Consulta Gratis en Miguel Iglesias y Pamplona
                </span>
              </div>

              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Agendador Rápido en 3 Pasos
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Elige tu sede en San Juan de Miraflores y envía tu cita directo
                al WhatsApp correspondiente.
              </p>

              {/* Indicador de pasos en píldoras */}
              <div className="mt-7 flex items-center gap-2">
                {[1, 2, 3].map((num: number) => (
                  <div
                    key={num}
                    className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
                      num <= bookingStep ? "bg-emerald-600" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>

              {/* PASO 1: SEDE Y SERVICIO */}
              {bookingStep === 1 && (
                <div className="mt-7">
                  <p className="text-sm font-extrabold text-slate-900">
                    Paso 1 de 3 · Elige la sede y el servicio
                  </p>

                  {/* Selector de las 3 Sedes Oficiales */}
                  <div className="mt-3.5 space-y-2.5">
                    {CLINIC_BRANCHES.map((branch: ClinicBranch) => {
                      const active = selectedBranchId === branch.id;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => setSelectedBranchId(branch.id)}
                          className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                            active
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                              : "bg-[#FAF9F6] hover:bg-emerald-50 text-slate-800 border-slate-200"
                          }`}
                        >
                          <div>
                            <p className="font-extrabold text-xs sm:text-sm">
                              {branch.shortName}
                            </p>
                            <p
                              className={`text-[11px] mt-0.5 ${
                                active ? "text-emerald-100" : "text-slate-500"
                              }`}
                            >
                              {branch.address}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold shrink-0 ${
                              active
                                ? "bg-white text-emerald-800"
                                : branch.is24h
                                ? "bg-rose-100 text-rose-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {branch.is24h ? "24h" : "Consulta Gratis"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tipo de Servicio */}
                  <div className="mt-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      ¿Qué servicio necesitas?
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        "Consulta Médica",
                        "Baño / Grooming",
                        "Ecografía / Rayos X",
                        "Urgencia 24h",
                      ].map((srv: string) => {
                        const active = bookingService === srv;
                        const isUrg = srv === "Urgencia 24h";
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => setBookingService(srv)}
                            className={`p-3.5 rounded-2xl border text-left font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                              active
                                ? isUrg
                                  ? "bg-rose-500 text-white border-rose-500 shadow-sm"
                                  : "bg-slate-900 text-white border-slate-900 shadow-sm"
                                : "bg-[#FAF9F6] hover:bg-emerald-50 text-slate-800 border-slate-200"
                            }`}
                          >
                            <span>{srv}</span>
                            {active && <Check className="w-4 h-4 stroke-[3]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-7 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-full text-sm font-bold transition-colors cursor-pointer"
                    >
                      Siguiente
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* PASO 2: MASCOTA Y HORARIO */}
              {bookingStep === 2 && (
                <div className="mt-7">
                  <p className="text-sm font-extrabold text-slate-900">
                    Paso 2 de 3 · Mascota y horario preferido
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">
                    {currentBranch.shortName} · {bookingService}
                  </p>

                  <div className="mt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      ¿Quién nos visita?
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(
                        [
                          { label: "Perro" as BookingPetOption, emoji: "🐶" },
                          { label: "Gato" as BookingPetOption, emoji: "🐱" },
                          {
                            label: "Conejo / Ave" as BookingPetOption,
                            emoji: "🐰",
                          },
                          {
                            label: "Otra mascota" as BookingPetOption,
                            emoji: "🦜",
                          },
                        ] as const
                      ).map((pet) => {
                        const active = bookingPet === pet.label;
                        return (
                          <button
                            key={pet.label}
                            type="button"
                            onClick={() => setBookingPet(pet.label)}
                            className={`py-3 px-2.5 rounded-2xl border text-center font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                              active
                                ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                                : "bg-[#FAF9F6] text-slate-800 border-slate-200 hover:border-emerald-300"
                            }`}
                          >
                            <span className="block text-lg mb-0.5">
                              {pet.emoji}
                            </span>
                            <span className="leading-tight block">
                              {pet.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      Turno preferido
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { label: "Mañana", icon: Sun },
                        { label: "Tarde", icon: Sunset },
                        { label: "Inmediato", icon: Zap },
                      ].map((shift) => {
                        const IconComp = shift.icon;
                        const active = bookingShift === shift.label;
                        return (
                          <button
                            key={shift.label}
                            type="button"
                            onClick={() => setBookingShift(shift.label)}
                            className={`py-3 px-3 rounded-2xl border flex flex-col items-center gap-1 font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                              active
                                ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                                : "bg-[#FAF9F6] text-slate-800 border-slate-200 hover:border-emerald-300"
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                            <span>{shift.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      ← Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingStep(3)}
                      className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white px-7 py-3.5 rounded-full text-sm font-bold transition-colors cursor-pointer"
                    >
                      Siguiente
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* PASO 3: NOMBRE Y ENVÍO AL WHATSAPP DE LA SEDE SELECCIONADA */}
              {bookingStep === 3 && (
                <div className="mt-7">
                  <p className="text-sm font-extrabold text-slate-900">
                    Paso 3 de 3 · Tus datos para confirmar
                  </p>

                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label
                        htmlFor="tutor-name-input"
                        className="block text-xs font-bold text-slate-600 mb-1"
                      >
                        Nombre del dueño
                      </label>
                      <input
                        id="tutor-name-input"
                        type="text"
                        value={ownerName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setOwnerName(e.target.value)
                        }
                        placeholder="Ej. Andrea Salazar"
                        className="w-full rounded-2xl bg-[#FAF9F6] border border-slate-200 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-slate-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pet-name-input"
                        className="block text-xs font-bold text-slate-600 mb-1"
                      >
                        Nombre de tu engreído (opcional)
                      </label>
                      <input
                        id="pet-name-input"
                        type="text"
                        value={petName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setPetName(e.target.value)
                        }
                        placeholder="Ej. Max / Michi / Copito"
                        className="w-full rounded-2xl bg-[#FAF9F6] border border-slate-200 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="mt-5 bg-emerald-50/80 rounded-2xl p-4 text-xs text-emerald-950 space-y-1.5">
                    <p>
                      <strong>Sede:</strong> {currentBranch.shortName} (WhatsApp:{" "}
                      {currentBranch.phoneDisplay})
                    </p>
                    <div className="flex flex-wrap gap-3 justify-between pt-1">
                      <span>
                        <strong>Servicio:</strong> {bookingService}
                      </span>
                      <span>
                        <strong>Mascota:</strong> {bookingPet}
                      </span>
                      <span>
                        <strong>Turno:</strong> {bookingShift}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900 text-left cursor-pointer"
                    >
                      ← Cambiar datos
                    </button>

                    <a
                      href={waLink(
                        buildWhatsAppBookingText(),
                        currentBranch.waNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-4 rounded-full text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Reservar por WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Mapa Principal Av. San Juan 981 (Frente a Rústica) */}
            <div
              id="ubicacion"
              className="lg:col-span-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-950/5 p-7 sm:p-10"
            >
              <span className="inline-flex items-center gap-2 bg-rose-100 text-rose-800 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                Sede Principal 24h · SJM
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Av. San Juan 981 – SJM
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600 font-medium">
                Referencia: Frente a Rústica · Atención 24 Horas
              </p>

              {/* Iframe funcional de Google Maps apuntando a Av. San Juan 981 */}
              <div className="mt-6 w-full h-64 sm:h-72 rounded-[1.75rem] overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="Mapa Sede Principal Clínica Veterinaria San Marcos - Av. San Juan 981, San Juan de Miraflores"
                  src={GOOGLE_MAPS_EMBED}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs sm:text-sm text-slate-600">
                  <p className="font-bold text-slate-900">
                    Central 24h y WhatsApp: +51 922 943 844
                  </p>
                  <p>clivetsanmarcos@gmail.com</p>
                </div>

                <a
                  href={mapsSearchUrl(MAIN_ADDRESS)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold transition-colors shrink-0"
                >
                  Abrir en Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Tarjetas limpias de las 3 Sedes Oficiales en San Juan de Miraflores */}
          <div className="mt-14">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                Nuestras 3 Sedes Oficiales
              </span>
              <h3 className="mt-2.5 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Siempre cerca de ti en San Juan de Miraflores
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLINIC_BRANCHES.map((branch: ClinicBranch) => (
                <article
                  key={branch.id}
                  className="bg-white rounded-[2.25rem] p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-extrabold ${
                          branch.is24h
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {branch.badge}
                      </span>
                    </div>

                    <h4 className="mt-4 text-xl font-extrabold text-slate-900">
                      {branch.fullName}
                    </h4>

                    <p className="mt-2 text-sm text-slate-700 font-medium flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{branch.address}</span>
                    </p>

                    <p className="mt-1.5 text-xs text-slate-500 pl-6">
                      Ref.: {branch.reference}
                    </p>

                    <p className="mt-3 text-sm font-bold text-slate-900 flex items-center gap-2">
                      <PhoneCall className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>WhatsApp: {branch.phoneDisplay}</span>
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-2.5">
                    <a
                      href={mapsSearchUrl(branch.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white px-5 py-3 rounded-full text-xs font-bold transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Cómo llegar en Google Maps
                    </a>

                    <a
                      href={waLink(
                        `Hola Clínica Veterinaria San Marcos (${branch.shortName}), deseo solicitar atención para mi mascota.`,
                        branch.waNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-5 py-3 rounded-full text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      WhatsApp de esta sede
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PIE DE PÁGINA (FOOTER) CON TIENDA ONLINE EN RAPPI Y ENLACE A CUATROWEB */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo-sanmarcos.png"
                alt="Clínica Veterinaria San Marcos"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-extrabold text-slate-900 text-base">
                  Clínica Veterinaria San Marcos
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sede Principal 24h: Av. San Juan 981 (Frente a Rústica) · SJM
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-600">
              <a
                href={waLink(
                  "Hola Clínica Veterinaria San Marcos, deseo comunicarme con ustedes.",
                  WA_MAIN
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-600 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                +51 922 943 844
              </a>
              <span className="text-slate-300">|</span>
              <a
                href="mailto:clivetsanmarcos@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-emerald-600 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-600" />
                clivetsanmarcos@gmail.com
              </a>
              <span className="text-slate-300">|</span>
              <a
                href={RAPPI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-orange-600 hover:text-orange-700 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Tienda Online en Rappi
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
            <p>
              © {new Date().getFullYear()} Clínica Veterinaria San Marcos.
              Casi 40 años salvando vidas.
            </p>
            <p>
              Diseñado por{" "}
              <a
                href="https://cuatroweb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-600 underline hover:text-emerald-700"
              >
                CuatroWeb
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE PÍLDORA DE WHATSAPP */}
      <a
        href={waLink(
          "Hola Clínica Veterinaria San Marcos, deseo agendar una consulta para mi mascota.",
          WA_MAIN
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp a Clínica Veterinaria San Marcos"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-900/30 font-bold text-xs sm:text-sm transition-all hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Directo</span>
      </a>
    </div>
  );
}
