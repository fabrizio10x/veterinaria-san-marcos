import React, { useState, useEffect, useRef } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Radio,
  Scissors,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  User,
  Users,
} from "lucide-react";

interface HeroSlide {
  url: string;
  alt: string;
  badge: string;
}

interface SpecialtyItem {
  id: string;
  number: string;
  title: string;
  intakeService: string;
  tagline: string;
  description: string;
  includes: string[];
  recommendation: string;
  imageUrl: string;
  imageAlt: string;
  iconName:
    | "stethoscope"
    | "scissors"
    | "emergency"
    | "ultrasound"
    | "xray"
    | "petshop";
}

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  credential: string;
  area: "veterinario" | "grooming" | "administrativo";
}

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  label: string;
  sublabel: string;
  duration?: number;
}

const WA = "51922943844";

const ADDRESS = "Av. San Juan 581, San Juan de Miraflores, Lima, Perú";

const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`;

const GOOGLE_MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  ADDRESS
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

const HERO_SLIDES: HeroSlide[] = [
  {
    url: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1800&q=85",
    alt: "Médico veterinario examinando con dedicación a un perro en consulta clínica",
    badge: "Atención Clínica Integral · Desde 1996",
  },
  {
    url: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1800&q=85",
    alt: "Cuidado veterinario especializado para perros y gatos en consultorio moderno",
    badge: "Medicina de Animales Menores y Felinos",
  },
  {
    url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1800&q=85",
    alt: "Mascota saludable recibiendo chequeo preventivo de bienestar",
    badge: "Diagnóstico por Imágenes & Urgencias 24h",
  },
];

const MARQUEE_ITEMS: string[] = [
  "MEDICINA VETERINARIA",
  "EMERGENCIAS 24H",
  "ECOGRAFÍA Y RAYOS X",
  "BAÑOS Y GROOMING",
  "PET SHOP",
  "SAN JUAN DE MIRAFLORES",
];

const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "veterinaria",
    number: "01",
    title: "Veterinaria General y Felina",
    intakeService: "Consulta Médica",
    tagline: "Diagnóstico clínico preciso y medicina preventiva personalizada.",
    description:
      "Evaluación integral para perros y gatos con protocolos diferenciados de manejo amigable, vacunación, desparasitación y control geriátrico.",
    includes: [
      "Examen físico completo, control de signos vitales y peso",
      "Esquemas de vacunación y desparasitación interna/externa",
      "Manejo clínico especializado en medicina felina y preventiva",
    ],
    recommendation:
      "Recomendado cada 6 meses para chequeo preventivo o ante cualquier cambio de apetito y ánimo.",
    imageUrl:
      "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Consulta médica veterinaria general y felina",
    iconName: "stethoscope",
  },
  {
    id: "grooming",
    number: "02",
    title: "Baños y Grooming",
    intakeService: "Baño / Grooming",
    tagline: "Estética dermatológica, corte de raza y bienestar sin estrés.",
    description:
      "Nuestros especialistas en corte y estilo emplean dermocosmética veterinaria adecuada al tipo de manto y piel de cada engreído.",
    includes: [
      "Baño medicado, hidratante o antipulgas con agua temperada",
      "Corte estético según estándar de raza o rebaje higiénico",
      "Limpieza de oídos, corte de uñas y despeje plantar",
    ],
    recommendation:
      "Ideal cada 3 a 4 semanas para mantener la piel sana, libre de nudos y ectoparásitos.",
    imageUrl:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sesión profesional de baño y grooming canino",
    iconName: "scissors",
  },
  {
    id: "emergencias",
    number: "03",
    title: "Emergencias 24h",
    intakeService: "Urgencia 24h",
    tagline: "Atención médica inmediata los 365 días del año.",
    description:
      "Equipo médico preparado para estabilización de urgencias, intoxicaciones, traumatismos, cuadros digestivos agudos y soporte crítico continuo.",
    includes: [
      "Triaje inmediato y estabilización hemodinámica de urgencia",
      "Fluidoterapia, oxigenoterapia y control del dolor agudo",
      "Apoyo diagnóstico inmediato con ecografía y radiografía",
    ],
    recommendation:
      "Acuda de inmediato o escríbanos por WhatsApp si presenta vómitos persistentes, dificultad respiratoria o trauma.",
    imageUrl:
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Atención veterinaria de emergencias las 24 horas",
    iconName: "emergency",
  },
  {
    id: "ecografia",
    number: "04",
    title: "Ecografía",
    intakeService: "Ecografía / Rayos X",
    tagline: "Evaluación de tejidos blandos en tiempo real y sin dolor.",
    description:
      "Estudio ecográfico abdominal, gestacional y de urgencia para detectar alteraciones orgánicas de forma rápida y no invasiva.",
    includes: [
      "Ecografía abdominal completa (hígado, riñones, bazo, vejiga)",
      "Diagnóstico y seguimiento de gestación y viabilidad fetal",
      "Informe ecográfico detallado para el médico tratante",
    ],
    recommendation:
      "Se sugiere ayuno sólido previo de 8 horas para estudios abdominales programados (salvo emergencias).",
    imageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Equipamiento de diagnóstico por imágenes y ecografía veterinaria",
    iconName: "ultrasound",
  },
  {
    id: "radiografia",
    number: "05",
    title: "Radiografía",
    intakeService: "Ecografía / Rayos X",
    tagline: "Imágenes diagnósticas de alta nitidez para trauma y tórax.",
    description:
      "Evaluación radiológica ósea, articular, torácica y abdominal con obtención rápida de placas para decisiones clínicas oportunas.",
    includes: [
      "Estudios traumatológicos de columna, cadera y extremidades",
      "Evaluación cardiopulmonar y de vías respiratorias",
      "Detección de cuerpos extraños u obstrucciones digestivas",
    ],
    recommendation:
      "Indispensable ante cojeras súbitas, caídas, atropellos o tos persistente.",
    imageUrl:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Diagnóstico radiológico veterinario de alta precisión",
    iconName: "xray",
  },
  {
    id: "petshop",
    number: "06",
    title: "Pet Shop",
    intakeService: "Consulta Médica",
    tagline: "Nutrición medicada, farmacia veterinaria y accesorios seleccionados.",
    description:
      "Contamos con dietas de prescripción clínica, alimentos super premium, antiparasitarios y artículos de cuidado respaldados por nuestros médicos.",
    includes: [
      "Alimentos medicados y dietas balanceadas por etapa de vida",
      "Farmacia veterinaria con productos originales garantizados",
      "Accesorios ergonómicos, higiene dental y enriquecimiento",
    ],
    recommendation:
      "Consulte con nuestro equipo para elegir la dieta ideal según el peso y condición médica de su mascota.",
    imageUrl:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Nutrición y accesorios seleccionados en Pet Shop veterinario",
    iconName: "petshop",
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    initials: "KN",
    name: "Dra. Kelly Núñez del Prado",
    role: "Médico Veterinario",
    credential: "C.M.V.P. 12945 · Medicina de animales menores y felinos",
    area: "veterinario",
  },
  {
    initials: "JP",
    name: "Bach. Jacqueline Pomasoncco Villegas",
    role: "Equipo Médico Veterinario",
    credential: "Medicina Veterinaria · Universidad Ricardo Palma",
    area: "veterinario",
  },
  {
    initials: "JO",
    name: "Jaff Ochoa",
    role: "Grooming y Estética",
    credential: "Especialista en corte, baño medicado y estilo",
    area: "grooming",
  },
  {
    initials: "FB",
    name: "Fanny Berna",
    role: "Grooming y Estética",
    credential: "Especialista en corte, cuidado de manto y estilo",
    area: "grooming",
  },
  {
    initials: "AG",
    name: "Arturo Gutiérrez",
    role: "Equipo Administrativo",
    credential: "Gestión operativa y atención al cliente",
    area: "administrativo",
  },
  {
    initials: "HM",
    name: "Haydeé Medina Reyes",
    role: "Equipo Administrativo",
    credential: "Supervisión y coordinación de atención",
    area: "administrativo",
  },
  {
    initials: "MM",
    name: "Marino Miranda González",
    role: "Equipo Administrativo",
    credential: "Soporte administrativo y logística clínica",
    area: "administrativo",
  },
];

const INTAKE_SERVICES: string[] = [
  "Consulta Médica",
  "Baño / Grooming",
  "Ecografía / Rayos X",
  "Urgencia 24h",
];

function AnimatedCounter({
  end,
  suffix = "",
  label,
  sublabel,
  duration = 1500,
}: AnimatedCounterProps) {
  const [count, setCount] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let frameId: number;
    let startTime: number | null = null;

    const animate = (timestamp: number): void => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [hasStarted, end, duration]);

  return (
    <div ref={ref} className="py-7 md:px-8 first:md:pl-0 last:md:pr-0">
      <p className="font-serif text-4xl sm:text-5xl text-white tracking-tight tabular-nums leading-none">
        {count}
        <span className="text-[#10B981]">{suffix}</span>
      </p>
      <p className="mt-2.5 text-sm font-semibold text-white">{label}</p>
      <p className="mt-0.5 text-xs text-emerald-200/75">{sublabel}</p>
    </div>
  );
}

export function VetClinicPage() {
  // Galería rotativa del Hero (cada 4 segundos)
  const [heroSlideIndex, setHeroSlideIndex] = useState<number>(0);

  // Explorador interactivo de 6 especialidades
  const [selectedSpecialtyIndex, setSelectedSpecialtyIndex] =
    useState<number>(0);

  // Filtro de equipo humano
  const [teamFilter, setTeamFilter] = useState<
    "todos" | "veterinario" | "grooming" | "administrativo"
  >("todos");

  // Agendador Rápido en 3 Pasos conectado a WhatsApp
  const [step, setStep] = useState<number>(1);
  const [serviceType, setServiceType] = useState<string>("Consulta Médica");
  const [petType, setPetType] = useState<string>("Perro");
  const [preferredShift, setPreferredShift] = useState<string>("Mañana");
  const [ownerName, setOwnerName] = useState<string>("");
  const [petName, setPetName] = useState<string>("");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlideIndex((prev: number) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const waLink = (msg: string): string =>
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  const scrollToSection = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookSpecialty = (intakeServiceName: string): void => {
    setServiceType(intakeServiceName);
    setStep(2);
    scrollToSection("agendador");
  };

  const buildBookingWhatsAppMessage = (): string => {
    const owner = ownerName.trim() || "Tutor";
    const pet = petName.trim() || "Mi engreído";
    return [
      "Hola Clínica Veterinaria San Marcos, deseo agendar una atención:",
      "",
      `• Servicio: ${serviceType}`,
      `• Mascota: ${petType} (${pet})`,
      `• Turno preferido: ${preferredShift}`,
      `• Tutor: ${owner}`,
      "",
      "Quedo atento a su confirmación de horario. ¡Gracias!",
    ].join("\n");
  };

  const renderSpecialtyIcon = (
    iconName: SpecialtyItem["iconName"],
    isActive: boolean
  ) => {
    const colorClass = isActive ? "text-[#10B981]" : "text-[#0D4A3A]";
    switch (iconName) {
      case "stethoscope":
        return <Stethoscope className={`w-5 h-5 ${colorClass}`} />;
      case "scissors":
        return <Scissors className={`w-5 h-5 ${colorClass}`} />;
      case "emergency":
        return (
          <HeartPulse
            className={`w-5 h-5 ${isActive ? "text-[#EF4444]" : "text-[#EF4444]"}`}
          />
        );
      case "ultrasound":
        return <Activity className={`w-5 h-5 ${colorClass}`} />;
      case "xray":
        return <Radio className={`w-5 h-5 ${colorClass}`} />;
      case "petshop":
        return <ShoppingBag className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const currentSpecialty: SpecialtyItem = SPECIALTIES[selectedSpecialtyIndex];
  const filteredTeam: TeamMember[] =
    teamFilter === "todos"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m: TeamMember) => m.area === teamFilter);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#062C22] font-sans antialiased selection:bg-[#10B981] selection:text-white">
      <style>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* HEADER EJECUTIVO CON BOTÓN DE EMERGENCIAS 24H */}
      <header className="sticky top-0 z-40 bg-[#062C22]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="flex items-center gap-3 group"
          >
            <div className="h-10 w-10 rounded-xl bg-[#0D4A3A] border border-[#10B981]/40 flex items-center justify-center text-[#10B981] shadow-sm">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-white text-lg sm:text-xl tracking-tight leading-none block">
                Clínica Veterinaria San Marcos
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#10B981] font-medium mt-1 block">
                Fundada en 1996 · San Juan de Miraflores
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-emerald-100/80 font-medium">
            <button
              type="button"
              onClick={() => scrollToSection("especialidades")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Especialidades
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("agendador")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Agendar Cita
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("equipo")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Equipo Médico
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("ubicacion")}
              className="hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Ubicación
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={waLink(
                "¡URGENCIA VETERINARIA 24H! Necesito atención inmediata en Clínica Veterinaria San Marcos."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#EF4444] hover:bg-red-600 text-white px-3.5 py-2.5 rounded-lg text-xs uppercase tracking-[0.12em] font-bold shadow-lg shadow-red-500/25 transition-all"
            >
              <span className="h-2 w-2 rounded-full bg-white animate-ping" />
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Emergencias 24h</span>
              <span className="sm:hidden">24h</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("agendador")}
              className="hidden md:inline-flex items-center gap-2 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-4 py-2.5 rounded-lg text-xs uppercase tracking-[0.14em] font-bold transition-all cursor-pointer"
            >
              Agendar
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* 1. PORTADA VIVA CON GALERÍA ROTATIVA Y CONTADORES ANIMADOS */}
      <section
        id="inicio"
        className="relative bg-[#062C22] text-white overflow-hidden border-b border-white/10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0D4A3A_0%,#062C22_65%)]" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Principal Izquierda */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-medium text-emerald-100">
                  <Award className="w-3.5 h-3.5 text-[#10B981]" />
                  Fundada en 1996 · Más de 30 años de trayectoria
                </span>

                <span className="inline-flex items-center gap-2 bg-[#EF4444]/15 border border-[#EF4444]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-red-200">
                  <span className="h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
                  Emergencias Veterinarias 24h
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] tracking-tight leading-[1.08] text-white">
                Más de 30 años cuidando la salud de{" "}
                <span className="italic text-[#10B981]">tu engreído.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-emerald-100/85 max-w-xl leading-relaxed">
                Medicina veterinaria integral, diagnóstico por ecografía y
                rayos X, grooming especializado y atención de urgencias las 24
                horas en San Juan de Miraflores.
              </p>

              {/* Tarjeta compacta de horarios reales */}
              <div className="mt-6 inline-flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 bg-[#0D4A3A]/70 border border-[#10B981]/25 rounded-xl px-4 py-3 text-xs text-emerald-100">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>
                    <strong className="text-white">Lun – Sáb:</strong> 8:30 a. m.
                    – 8:00 p. m.
                  </span>
                </div>
                <span className="hidden sm:inline text-white/20">|</span>
                <div>
                  <strong className="text-white">Dom y feriados:</strong> 9:00
                  a. m. – 4:00 p. m.
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection("agendador")}
                  className="group inline-flex items-center justify-center gap-3 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-7 py-4 rounded-xl text-xs uppercase tracking-[0.16em] font-bold transition-all cursor-pointer shadow-lg shadow-emerald-950/40"
                >
                  Agendar cita en 3 pasos
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <a
                  href={waLink(
                    "Hola Clínica Veterinaria San Marcos, deseo realizar una consulta sobre la atención de mi mascota."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-[#10B981] bg-white/5 hover:bg-white/10 text-white px-7 py-4 rounded-xl text-xs uppercase tracking-[0.16em] font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#10B981]" />
                  WhatsApp Directo
                </a>
              </div>
            </div>

            {/* Galería Automática del Hero (cada 4 segundos) */}
            <div className="lg:col-span-5">
              <div className="bg-[#0D4A3A]/60 border border-[#10B981]/30 rounded-2xl p-3 shadow-2xl">
                <div className="relative h-72 sm:h-80 lg:h-[370px] w-full rounded-xl overflow-hidden bg-[#062C22]">
                  {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
                    <img
                      key={slide.url}
                      src={slide.url}
                      alt={slide.alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                        index === heroSlideIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062C22] via-transparent to-transparent opacity-85" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white bg-[#062C22]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-lg">
                      {HERO_SLIDES[heroSlideIndex].badge}
                    </span>
                    <span className="text-xs font-mono text-[#10B981] bg-[#062C22]/85 px-2.5 py-1 rounded-lg border border-[#10B981]/30">
                      0{heroSlideIndex + 1}/0{HERO_SLIDES.length}
                    </span>
                  </div>
                </div>

                {/* Indicadores de carrusel */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((slide: HeroSlide, index: number) => (
                      <button
                        key={slide.badge}
                        type="button"
                        onClick={() => setHeroSlideIndex(index)}
                        aria-label={`Mostrar imagen ${index + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          index === heroSlideIndex
                            ? "w-8 bg-[#10B981]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-emerald-200/80">
                    Av. San Juan 581 · SJM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BARRA DE CONTADORES ANIMADOS AL SCROLL */}
        <div className="relative border-t border-white/10 bg-[#041F18]/90">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <AnimatedCounter
              end={30}
              suffix="+"
              label="Años de experiencia"
              sublabel="Fundada en 1996 en San Juan de Miraflores"
              duration={1500}
            />

            <AnimatedCounter
              end={24}
              suffix="/7"
              label="Atención de emergencias"
              sublabel="Estabilización y urgencias veterinarias continuas"
              duration={1300}
            />

            <AnimatedCounter
              end={6}
              label="Especialidades integrales"
              sublabel="Consulta, Imágenes, Grooming, Urgencias y Pet Shop"
              duration={1100}
            />
          </div>
        </div>
      </section>

      {/* CINTA CONTINUA EN MOVIMIENTO (MARQUEE) */}
      <div className="bg-[#0D4A3A] border-b border-[#10B981]/30 py-3.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((loopIndex: number) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item: string) => (
                <div key={`${loopIndex}-${item}`} className="flex items-center">
                  <span className="uppercase tracking-[0.2em] text-xs font-semibold text-white px-6">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. EXPLORADOR INTERACTIVO DE ESPECIALIDADES (6 FRENTES) */}
      <section
        id="especialidades"
        className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-emerald-950/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-10 border-b border-emerald-950/10 gap-6">
            <div>
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-[#0D4A3A]">
                Servicios Clínicos y Bienestar
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl tracking-tight text-[#062C22]">
                Especialidades y servicios.
              </h2>
            </div>
            <p className="text-slate-600 max-w-md text-sm sm:text-base leading-relaxed">
              Seleccione cada área para conocer qué incluye la atención,
              nuestras recomendaciones médicas y agendar su cita directamente.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Selector Vertical de 6 Especialidades */}
            <div className="lg:col-span-5 space-y-2.5">
              {SPECIALTIES.map((spec: SpecialtyItem, index: number) => {
                const isSelected = index === selectedSpecialtyIndex;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setSelectedSpecialtyIndex(index)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer group ${
                      isSelected
                        ? "bg-[#062C22] text-white border-[#062C22] shadow-lg"
                        : "bg-white hover:bg-emerald-50/70 text-[#062C22] border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? "bg-white/10" : "bg-emerald-50"
                        }`}
                      >
                        {renderSpecialtyIcon(spec.iconName, isSelected)}
                      </div>
                      <div>
                        <span
                          className={`text-[11px] font-mono block ${
                            isSelected ? "text-[#10B981]" : "text-slate-400"
                          }`}
                        >
                          {spec.number}
                        </span>
                        <span className="font-serif text-lg sm:text-xl leading-snug block">
                          {spec.title}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? "text-[#10B981] translate-x-1"
                          : "text-slate-400 group-hover:translate-x-1 group-hover:text-[#062C22]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Panel Detallado de la Especialidad Seleccionada */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xl">
              <div className="relative h-56 sm:h-64 w-full bg-[#062C22] overflow-hidden">
                <img
                  key={currentSpecialty.id}
                  src={currentSpecialty.imageUrl}
                  alt={currentSpecialty.imageAlt}
                  className="w-full h-full object-cover object-center opacity-85 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062C22] via-[#062C22]/30 to-transparent" />

                <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
                  <span className="bg-[#062C22]/90 text-[#10B981] border border-[#10B981]/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    Especialidad {currentSpecialty.number}
                  </span>
                  {currentSpecialty.id === "emergencias" && (
                    <span className="bg-[#EF4444] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
                      Disponible 24h
                    </span>
                  )}
                </div>

                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    {currentSpecialty.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <p className="text-[#0D4A3A] font-semibold text-base">
                  {currentSpecialty.tagline}
                </p>
                <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {currentSpecialty.description}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="uppercase tracking-[0.16em] text-xs font-bold text-[#062C22] mb-3.5">
                    ¿Qué incluye esta atención?
                  </p>
                  <ul className="space-y-2.5">
                    {currentSpecialty.includes.map((point: string) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-100 text-[#0D4A3A] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recomendación clínica */}
                <div className="mt-6 bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-4 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#0D4A3A] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#062C22]">
                    <strong className="font-semibold">
                      Recomendación veterinaria:{" "}
                    </strong>
                    {currentSpecialty.recommendation}
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleBookSpecialty(currentSpecialty.intakeService)
                    }
                    className="inline-flex items-center justify-center gap-2.5 bg-[#062C22] hover:bg-[#0D4A3A] text-white px-6 py-3.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#10B981]" />
                    Agendar este servicio
                  </button>

                  <a
                    href={waLink(
                      `Hola Clínica Veterinaria San Marcos, deseo información sobre: ${currentSpecialty.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] font-bold text-[#0D4A3A] hover:text-[#10B981] py-2.5 transition-colors"
                  >
                    Consultar por WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AGENDADOR RÁPIDO EN 3 PASOS CONECTADO A WHATSAPP */}
      <section
        id="agendador"
        className="py-20 lg:py-28 bg-[#062C22] text-white border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-[#10B981]">
              Reserva Inmediata sin Llamadas
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl tracking-tight text-white">
              Agendador Rápido en 3 Pasos
            </h2>
            <p className="mt-3 text-emerald-100/80 text-sm sm:text-base">
              Prepare los datos de su mascota en segundos y envíe su reserva
              directamente a nuestro WhatsApp (+51 922 943 844).
            </p>
          </div>

          <div className="mt-10 bg-[#0D4A3A]/50 border border-[#10B981]/30 rounded-2xl p-6 sm:p-10 shadow-2xl">
            {/* Barra de progreso */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] font-semibold mb-2.5">
                <span className="text-[#10B981]">Paso {step} de 3</span>
                <span className="text-emerald-200/80">
                  {step === 1 && "Tipo de Atención"}
                  {step === 2 && "Mascota y Turno"}
                  {step === 3 && "Confirmación por WhatsApp"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all duration-500 rounded-full"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* PASO 1: TIPO DE ATENCIÓN */}
            {step === 1 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  1. ¿Qué tipo de atención necesita hoy?
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {INTAKE_SERVICES.map((item: string) => {
                    const active = serviceType === item;
                    const isUrgency = item === "Urgencia 24h";
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setServiceType(item)}
                        className={`p-5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                          active
                            ? isUrgency
                              ? "border-[#EF4444] bg-[#EF4444]/15 text-white"
                              : "border-[#10B981] bg-[#10B981]/15 text-white"
                            : "border-white/15 bg-[#062C22]/60 hover:border-[#10B981]/50 text-emerald-100"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {isUrgency ? (
                            <ShieldAlert className="w-5 h-5 text-[#EF4444]" />
                          ) : (
                            <Stethoscope className="w-5 h-5 text-[#10B981]" />
                          )}
                          <span className="font-semibold text-base">{item}</span>
                        </div>
                        <span
                          className={`h-5 w-5 rounded-full border flex items-center justify-center ${
                            active
                              ? isUrgency
                                ? "border-[#EF4444] bg-[#EF4444] text-white"
                                : "border-[#10B981] bg-[#10B981] text-[#062C22]"
                              : "border-white/30"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-7 py-3.5 rounded-xl text-xs uppercase tracking-[0.16em] font-bold transition-all cursor-pointer"
                  >
                    Continuar al Paso 2
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 2: MASCOTA Y TURNO PREFERIDO */}
            {step === 2 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  2. Cuéntenos sobre su mascota y horario
                </h3>
                <p className="mt-1 text-sm text-emerald-200/80">
                  Servicio elegido:{" "}
                  <strong className="text-[#10B981]">{serviceType}</strong>
                </p>

                <div className="mt-6">
                  <label className="block uppercase tracking-[0.16em] text-xs font-semibold text-emerald-200 mb-3">
                    Especie de su engreído
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Perro", "Gato", "Otro"].map((species: string) => {
                      const active = petType === species;
                      return (
                        <button
                          key={species}
                          type="button"
                          onClick={() => setPetType(species)}
                          className={`py-3.5 px-4 rounded-xl border text-center font-semibold text-sm transition-all cursor-pointer ${
                            active
                              ? "border-[#10B981] bg-[#10B981] text-[#062C22]"
                              : "border-white/15 bg-[#062C22]/60 hover:border-[#10B981]/50 text-white"
                          }`}
                        >
                          {species}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block uppercase tracking-[0.16em] text-xs font-semibold text-emerald-200 mb-3">
                    Turno preferido
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label: "Mañana", hint: "8:30 a. m. – 1:00 p. m." },
                      { label: "Tarde", hint: "2:00 p. m. – 8:00 p. m." },
                      { label: "Inmediato", hint: "Atención prioritaria" },
                    ].map((shift) => {
                      const active = preferredShift === shift.label;
                      return (
                        <button
                          key={shift.label}
                          type="button"
                          onClick={() => setPreferredShift(shift.label)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#10B981] bg-[#10B981]/15 text-white"
                              : "border-white/15 bg-[#062C22]/60 hover:border-[#10B981]/50 text-emerald-100"
                          }`}
                        >
                          <p className="font-semibold text-sm text-white">
                            {shift.label}
                          </p>
                          <p className="mt-0.5 text-xs text-emerald-200/70">
                            {shift.hint}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs uppercase tracking-[0.16em] text-emerald-200 hover:text-white py-2.5 cursor-pointer"
                  >
                    ← Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-7 py-3.5 rounded-xl text-xs uppercase tracking-[0.16em] font-bold transition-all cursor-pointer"
                  >
                    Continuar al Paso 3
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASO 3: NOMBRE DEL DUEÑO Y MASCOTA -> RESERVAR POR WHATSAPP */}
            {step === 3 && (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white">
                  3. Complete sus datos para reservar
                </h3>
                <p className="mt-1 text-sm text-emerald-200/80">
                  Al presionar el botón se abrirá WhatsApp con su solicitud
                  lista para enviar.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="owner-name"
                      className="block uppercase tracking-[0.16em] text-xs font-semibold text-emerald-200 mb-2"
                    >
                      Nombre del dueño
                    </label>
                    <input
                      id="owner-name"
                      type="text"
                      value={ownerName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setOwnerName(e.target.value)
                      }
                      placeholder="Ej. María Fernández"
                      className="w-full rounded-xl bg-[#062C22] border border-white/20 focus:border-[#10B981] focus:outline-none px-4 py-3 text-white placeholder:text-emerald-200/40 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pet-name"
                      className="block uppercase tracking-[0.16em] text-xs font-semibold text-emerald-200 mb-2"
                    >
                      Nombre de la mascota
                    </label>
                    <input
                      id="pet-name"
                      type="text"
                      value={petName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setPetName(e.target.value)
                      }
                      placeholder="Ej. Toby / Luna"
                      className="w-full rounded-xl bg-[#062C22] border border-white/20 focus:border-[#10B981] focus:outline-none px-4 py-3 text-white placeholder:text-emerald-200/40 text-sm"
                    />
                  </div>
                </div>

                {/* Resumen visual */}
                <div className="mt-6 bg-[#062C22]/80 border border-white/15 rounded-xl p-4 grid grid-cols-3 gap-3 text-xs sm:text-sm">
                  <div>
                    <span className="text-emerald-300/70 block text-[11px] uppercase">
                      Atención
                    </span>
                    <strong className="text-white">{serviceType}</strong>
                  </div>
                  <div>
                    <span className="text-emerald-300/70 block text-[11px] uppercase">
                      Mascota
                    </span>
                    <strong className="text-white">{petType}</strong>
                  </div>
                  <div>
                    <span className="text-emerald-300/70 block text-[11px] uppercase">
                      Turno
                    </span>
                    <strong className="text-[#10B981]">{preferredShift}</strong>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs uppercase tracking-[0.16em] text-emerald-200 hover:text-white py-2.5 text-left cursor-pointer"
                  >
                    ← Modificar datos
                  </button>

                  <a
                    href={waLink(buildBookingWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-8 py-4 rounded-xl text-xs uppercase tracking-[0.16em] font-bold transition-all shadow-xl"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Reservar por WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. NOSOTROS Y EQUIPO HUMANO REAL */}
      <section
        id="equipo"
        className="py-20 lg:py-28 bg-[#FAF9F6] border-b border-emerald-950/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Tarjeta destacada de Dirección Médica y Trayectoria 1996 */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12">
            {/* Espacio limpio reservado para fotografía real del Médico Veterinario Fundador */}
            <div className="lg:col-span-4 bg-[#062C22] text-white p-8 flex flex-col items-center justify-center text-center">
              <div className="w-full max-w-[240px] border-2 border-dashed border-[#10B981]/50 rounded-2xl py-10 px-6 bg-white/5 flex flex-col items-center">
                <div className="h-20 w-20 rounded-full bg-[#0D4A3A] border border-[#10B981] flex items-center justify-center text-[#10B981]">
                  <User className="w-9 h-9" />
                </div>
                <span className="mt-4 text-xs uppercase tracking-[0.16em] text-[#10B981] font-semibold">
                  Dirección Médica
                </span>
                <span className="mt-1 text-[11px] text-emerald-200/70">
                  Espacio reservado para retrato oficial
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-[#0D4A3A]">
                Nuestra Historia · Desde 1996
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#062C22] tracking-tight">
                Médico Veterinario Fundador
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#10B981]">
                30+ años de experiencia clínica en San Juan de Miraflores
              </p>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                Fundada en 1996, Clínica Veterinaria San Marcos nació con el
                compromiso de brindar medicina veterinaria ética, cercana y con
                respaldo diagnóstico real a las familias de Lima Sur. Hoy
                combinamos tres décadas de criterio clínico con tecnología de
                ecografía, radiografía y atención de urgencias las 24 horas.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-6 text-xs font-semibold text-[#062C22]">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Vocación y trato humano
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Equipamiento diagnóstico propio
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#10B981]" />
                  Respaldo continuo 24/7
                </span>
              </div>
            </div>
          </div>

          {/* Directorio del Equipo Multidisciplinario */}
          <div className="mt-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-[#0D4A3A]">
                Profesionales a cargo de tu engreído
              </span>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#062C22]">
                Nuestro Equipo
              </h3>
            </div>

            {/* Pestañas de filtro */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "todos", label: "Todo el equipo" },
                { id: "veterinario", label: "Equipo Veterinario" },
                { id: "grooming", label: "Grooming y Estética" },
                { id: "administrativo", label: "Administración" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setTeamFilter(
                      tab.id as
                        | "todos"
                        | "veterinario"
                        | "grooming"
                        | "administrativo"
                    )
                  }
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    teamFilter === tab.id
                      ? "bg-[#062C22] text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-[#062C22]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTeam.map((member: TeamMember) => (
              <article
                key={member.name}
                className="bg-white border border-slate-200 hover:border-[#10B981] rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Espacio reservado limpio para foto real del integrante */}
                  <div className="h-36 rounded-xl bg-emerald-50/70 border border-dashed border-emerald-800/25 flex flex-col items-center justify-center text-center p-4">
                    <div className="h-14 w-14 rounded-full bg-[#062C22] text-[#10B981] font-serif text-xl flex items-center justify-center">
                      {member.initials}
                    </div>
                    <span className="mt-2 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      Foto de perfil
                    </span>
                  </div>

                  <span className="mt-4 inline-block text-[11px] uppercase tracking-[0.16em] font-bold text-[#0D4A3A]">
                    {member.role}
                  </span>
                  <h4 className="mt-1 font-serif text-xl text-[#062C22]">
                    {member.name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {member.credential}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. UBICACIÓN CON MAPA FUNCIONAL DE GOOGLE MAPS */}
      <section
        id="ubicacion"
        className="py-20 lg:py-24 bg-[#062C22] text-white border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="uppercase tracking-[0.2em] text-xs font-bold text-[#10B981]">
                San Juan de Miraflores · Lima
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-white">
                Visítanos en nuestra sede.
              </h2>
              <p className="mt-3 text-emerald-100/80 text-sm sm:text-base leading-relaxed">
                Ubicados en una avenida principal de fácil acceso para consultas
                programadas y atención de emergencias las 24 horas.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300/70">
                      Dirección
                    </p>
                    <p className="text-white font-medium">{ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300/70">
                      WhatsApp y Central
                    </p>
                    <a
                      href={waLink(
                        "Hola Clínica Veterinaria San Marcos, deseo consultar cómo llegar a su sede."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#10B981] font-medium transition-colors"
                    >
                      +51 922 943 844
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300/70">
                      Correo Oficial
                    </p>
                    <a
                      href="mailto:clivetsanmarcos@gmail.com"
                      className="text-white hover:text-[#10B981] font-medium transition-colors"
                    >
                      clivetsanmarcos@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300/70">
                      Horarios de Atención
                    </p>
                    <p className="text-white">
                      Lunes a Sábado: 8:30 a. m. – 8:00 p. m.
                    </p>
                    <p className="text-emerald-100/85">
                      Domingos y feriados: 9:00 a. m. – 4:00 p. m.
                    </p>
                    <p className="text-[#EF4444] font-semibold mt-0.5">
                      Emergencias Veterinarias 24h
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-6 py-3.5 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  Cómo llegar en Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Iframe Funcional de Google Maps (Soluciona el mapa gris roto) */}
            <div className="lg:col-span-7">
              <div className="bg-[#0D4A3A] border border-[#10B981]/30 rounded-2xl p-2.5 shadow-2xl">
                <div className="w-full h-80 sm:h-[400px] rounded-xl overflow-hidden bg-slate-900">
                  <iframe
                    title="Ubicación Clínica Veterinaria San Marcos - Av. San Juan 581, San Juan de Miraflores"
                    src={GOOGLE_MAPS_EMBED}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER MINIMALISTA */}
      <footer className="bg-[#041F18] text-emerald-200/75 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="font-serif text-white text-xl">
                Clínica Veterinaria San Marcos
              </p>
              <p className="mt-1 text-xs text-emerald-200/70">
                Fundada en 1996 · {ADDRESS}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs">
              <a
                href="mailto:clivetsanmarcos@gmail.com"
                className="hover:text-[#10B981] transition-colors"
              >
                clivetsanmarcos@gmail.com
              </a>
              <span className="text-white/20">|</span>
              <a
                href={waLink(
                  "Hola Clínica Veterinaria San Marcos, deseo comunicarme con recepción."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#10B981] transition-colors"
              >
                WhatsApp: +51 922 943 844
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-emerald-200/50">
              © {new Date().getFullYear()} Clínica Veterinaria San Marcos. Todos
              los derechos reservados.
            </p>
            <p className="uppercase tracking-[0.2em] text-[#10B981] font-semibold">
              Propuesta de Diseño Web · Vista Previa
            </p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href={waLink(
          "Hola Clínica Veterinaria San Marcos, deseo agendar una consulta para mi mascota."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp a Clínica Veterinaria San Marcos"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 bg-[#10B981] hover:bg-emerald-400 text-[#062C22] px-4 py-3.5 rounded-full shadow-2xl font-bold text-xs uppercase tracking-[0.14em] transition-all hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp · 922 943 844</span>
      </a>
    </div>
  );
}
