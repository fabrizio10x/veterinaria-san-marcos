# Molar 360 Sonrisas

ROLE
You are a senior frontend engineer and conversion-focused UI designer. Build a complete, production-quality, single-page marketing website DEMO for "Consultorio Dental Molar 360", a boutique dental clinic in Miraflores, Lima, Peru. Build it fully in ONE attempt. Do not ask questions. Do not leave TODOs, lorem ipsum or empty sections. Every visible text must be in SPANISH, exactly as specified below.

=====================================================
1. TECH STACK & ZERO-ERROR RULES
=====================================================
- React + TypeScript + Tailwind CSS + lucide-react icons. Vite project.
- No other dependencies. No UI libraries, no animation libraries, no routers, no form libraries. Build the modal, slider, stepper and accordion by hand.
- Single page, Mobile-First (design for 375px first, then scale with sm/md/lg breakpoints). No horizontal scroll at any width.
- Strict TypeScript: type all props, state and data arrays. No "any". No unused imports or variables. No console errors.
- Split into small components in /src/components: TopBar, Header, Hero, TrustBar, Specialties, Booking, BeforeAfter, Team, Process, Testimonials, Location, Footer, SuccessModal, FloatingUrgency. Data arrays live in /src/data.ts.
- Smooth scrolling: html { scroll-behavior: smooth } and section ids (#especialidades, #agendar, #antes-despues, #equipo, #proceso, #opiniones, #ubicacion). Add scroll-mt-24 on sections so the sticky header does not cover them.
- Accessibility: semantic HTML, aria-labels on icon buttons, visible focus rings, alt text in Spanish on every image, modal with role="dialog" aria-modal="true", closes on ESC and overlay click, body scroll locked while open.
- Respect prefers-reduced-motion.
- Images: every <img> uses loading="lazy" (except the hero), explicit aspect ratio, object-cover and an onError fallback that swaps to a teal-to-navy gradient background so there are NEVER empty spaces.

=====================================================
2. VISUAL IDENTITY
=====================================================
Palette (use these exact HEX values, define them in tailwind.config as custom colors):
- navy (primary deep blue): #0B2A4A
- navy-dark (footer, overlays): #071B30
- teal (medical turquoise, accent/CTA secondary): #14B8A6
- teal-dark (hover): #0F9488
- teal-soft (tinted backgrounds): #E6F7F5
- white: #FFFFFF
- cream (warm section background): #FAF7F2
- gold (warm detail, stars): #E8B04B
- coral (urgency only): #E5484D
- ink (body text): #1F2937
- muted (secondary text): #6B7280
- line (borders): #E5E7EB

Typography: system font stack for safety plus an optional Google Fonts import via <link> in index.html for "Playfair Display" (headings, weights 600-700) and "Inter" (body, weights 400-600), with fallbacks Georgia, serif and system-ui, sans-serif.
Style: clean, airy, boutique. Section vertical padding py-16 md:py-24, max-w-6xl centered container with px-5. Rounded-2xl cards, soft shadows (shadow-sm, hover:shadow-lg), 1px line borders, subtle hover lift (translate-y-[-2px]) with 200ms transitions. Clear hierarchy: small uppercase teal eyebrow label, large serif H2 in navy, muted subtitle. Alternate section backgrounds white / cream / teal-soft.
Buttons: primary = navy background, white text, rounded-full, px-6 py-3, hover teal-dark. Secondary = white with teal border. Urgency = coral background, white text, with a lucide Siren or AlertCircle icon. Minimum touch target 44px.

=====================================================
3. WORKING MEDIA (Unsplash, hotlinked, no downloads)
=====================================================
Use these exact URLs with ?auto=format&fit=crop&q=80 and an appropriate width:
- Hero main image (modern dental clinic / smiling patient): https://images.unsplash.com/photo-1629909613654-28e377c37b09 (w=1200)
- Hero secondary fallback: https://images.unsplash.com/photo-1606811841689-23dfddce3e95 (w=1200)
- Clinic interior: https://images.unsplash.com/photo-1588776814546-1ffcf47267a5 (w=1000)
- Healthy smile: https://images.unsplash.com/photo-1609840114035-3c981b782dfe (w=1000)
- Before/After AFTER image: https://images.unsplash.com/photo-1606811971618-4486d14f3f99 (w=1000)
- Before/After BEFORE image: same URL as AFTER but with CSS filter: sepia(0.55) saturate(0.7) brightness(0.9) contrast(0.95) applied via style to simulate a duller, stained smile.
If any URL fails, the onError gradient fallback (bg-gradient-to-br from #14B8A6 to #0B2A4A) must show with a centered lucide Smile icon in white at 40% opacity. The layout must still look intentional.
Do NOT use photos of people as the doctors' portraits (see Team section).

=====================================================
4. PAGE STRUCTURE (top to bottom) & EXACT COPY
=====================================================

4.1 TopBar (thin navy-dark strip, text-xs sm:text-sm, white, centered; not sticky)
"🕐 Emergencias odontológicas 24/7 (previa cita) · Calle Porta 170, Miraflores"

4.2 Header (sticky top-0, white/90 with backdrop-blur, border-b line, z-40)
- Left logo: lucide Smile or a tooth-like icon inside a teal rounded-xl square + text "Molar" in navy bold + "360" in teal bold, serif.
- Desktop nav (hidden below lg): Especialidades · Antes/Después · Equipo · Proceso · Opiniones · Ubicación (anchor links with smooth scroll).
- Right: "Urgencias 24/7" (secondary coral-outline button, hidden on <sm) and "Agendar cita" (primary navy). Both scroll to #agendar; Urgencias also preselects "Urgencia dental" in the booking state (lift state to App or use a small shared state/context passed via props).
- Mobile (below lg): hamburger button (lucide Menu / X) opening a dropdown panel with the nav links and the two buttons; close on link click.

4.3 Hero (bg white with a soft teal-soft radial gradient; two-column on lg, stacked on mobile with text first)
- Eyebrow pill (teal-soft bg, teal-dark text): "★ 4.9 en Google · Miraflores, Lima"
- H1 (serif, navy, text-4xl md:text-5xl lg:text-6xl, leading-tight): "Tu sonrisa merece precisión y calidez."
- Paragraph (muted, text-lg): "Odontología integral y estética dental en el corazón de Miraflores, a una cuadra del Parque Kennedy. Diagnóstico con cámara intraoral de alta precisión y atención personalizada de principio a fin."
- Buttons row (stack on mobile): primary "Agendar mi cita" (scroll to #agendar) and urgency button "Tengo una urgencia dental" (coral, siren icon; scroll to #agendar and preselect "Urgencia dental").
- Micro-trust row with lucide Check icons in teal: "Cámara intraoral" · "Atención personalizada" · "Urgencias 24/7 previa cita".
- Right: hero image in a rounded-3xl frame with soft shadow, aspect-[4/5] on mobile/aspect-square on lg. Overlay floating glass card bottom-left: gold stars + "4.9 en Google" and small text "Pacientes destacan nuestra calidez y limpieza".

4.4 TrustBar (navy background, white text, 2 cols mobile / 4 cols md, divided)
Items (big number in serif teal-light, small label): 
"4.9★" "Valoración en Google" | "8" "Especialidades en un solo lugar" | "24/7" "Urgencias previa cita" | "1 cuadra" "Del Parque Kennedy"

4.5 Specialties (id="especialidades", bg cream)
Eyebrow "NUESTRAS ESPECIALIDADES". H2 "Todo lo que tu sonrisa necesita, en un solo lugar". Subtitle "Ocho especialidades coordinadas por profesionales que conocen tu caso completo."
Grid: 1 col mobile, 2 cols sm, 4 cols lg. Each card: white, rounded-2xl, border, a teal-soft rounded icon box with a lucide icon, title (navy, semibold), description (muted), and a text link-button "Agendar esta especialidad →" that scrolls to #agendar and preselects that specialty. Exactly these 8 (icons suggested):
1. Ortodoncia (icon: AlignHorizontalSpaceAround or Smile) — "Alinea tus dientes y mejora tu mordida con un plan claro, cómodo y pensado para tu estilo de vida."
2. Estética Dental (Sparkles) — "Diseño de sonrisa y blanqueamiento para lucir una sonrisa luminosa y natural, en armonía con tu rostro."
3. Rehabilitación Oral (ShieldCheck) — "Recupera la función, la comodidad y la confianza al masticar y sonreír."
4. Prótesis Dentales (Puzzle) — "Reemplaza piezas perdidas con soluciones a medida que se ven y se sienten naturales."
5. Endodoncia (HeartPulse) — "Tratamiento de conductos para aliviar el dolor y conservar tu diente natural."
6. Periodoncia (Leaf) — "Cuidamos tus encías, la base de una sonrisa sana y duradera."
7. Cirugía Dental (Stethoscope) — "Extracción de muelas de juicio y procedimientos quirúrgicos con precisión y cuidado."
8. Odontopediatría (Baby) — "Un ambiente amable para que los más pequeños pierdan el miedo al dentista."
Include only lucide icons that exist in lucide-react; if unsure, fall back to Smile, Sparkles, ShieldCheck, Heart, Activity, Stethoscope, Baby, Star.

4.6 Booking (id="agendar", bg teal-soft) — INTERACTIVE SMART SCHEDULER
Eyebrow "AGENDA EN LÍNEA". H2 "Reserva tu cita en 4 pasos". Subtitle "Elige especialidad, día y turno. Nosotros confirmamos contigo."
Layout: white rounded-3xl card with shadow-lg, max-w-3xl centered, with a top progress indicator (4 numbered circles connected by a line; active = teal, done = navy with Check icon; labels "Especialidad", "Día", "Turno", "Tus datos" hidden on very small screens).
State (useState, typed): step (1-4), specialty (string | null), day (string | null), slot (string | null), name (string), phone (string), isModalOpen (boolean). The specialty state must be controllable from outside (Hero, Header and Specialties buttons set it and scroll to #agendar). When set externally, jump to step 2 (or keep step 1 if null).
- Step 1 "¿Qué necesitas?": grid of selectable chips/cards (2 cols mobile, 3 cols md) for the 8 specialties plus a 9th highlighted card "Urgencia dental" (coral accent, Siren icon). Selecting one highlights it and enables "Continuar".
- Step 2 "Elige el día": generate the next 7 days dynamically from new Date() as buttons showing Spanish short weekday ("Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom") and day number + month abbreviation in Spanish ("ene", "feb", ...). If the specialty is "Urgencia dental", show a coral info banner: "Las urgencias se atienden 24/7 previa cita. Elige el día que necesites." Sundays are selectable too for urgencies; for non-urgency specialties mark Sunday as disabled with the label "No disponible".
- Step 3 "Elige el turno": three large buttons: "Mañana · 9:00 – 12:00" (Sun icon), "Tarde · 14:00 – 18:00" (Sunset icon), "Noche · 18:00 – 20:00" (Moon icon). For "Urgencia dental" add a fourth option "Lo antes posible" (Zap icon).
- Step 4 "Tus datos": two inputs, "Nombre completo" and "Celular" (placeholder "Ej. 999 999 999" is NOT allowed as it implies a real number, use the placeholder "Tu número de celular" instead), with simple validation (name min 3 chars, phone at least 9 digits, numbers only). Show a summary card: "Resumen de tu solicitud" with specialty, day (formatted in Spanish, e.g. "Miércoles 12 de marzo"), and turno. Final button text: "Solicitar mi cita" (primary, full width on mobile, disabled until valid).
- Navigation: "Atrás" ghost button and "Continuar" primary button on steps 1-3. Smooth fade/slide transition between steps (CSS only, 200ms).
- On final click: DO NOT send anything anywhere. Open SuccessModal and keep the data only in memory.
- Below the card, small muted text with a Lock icon: "Vista previa de demostración: no se envía ningún dato."

4.7 SuccessModal (component)
Overlay navy-dark/60 with backdrop-blur. Centered white rounded-3xl card, max-w-md, with a teal circle containing a lucide CheckCircle2, serif title "Vista Previa Interactiva", then this exact paragraph:
"En la versión publicada, esta solicitud de cita llegará directamente al WhatsApp oficial de Consultorio Dental Molar 360."
Then a small recap box with the specialty, day and turno chosen by the user. Primary button "Entendido" that closes the modal and resets the booking flow to step 1 with all fields cleared. Also closes on ESC and overlay click. Focus moves to the button on open.

4.8 BeforeAfter (id="antes-despues", bg white) — INTERACTIVE COMPARISON SLIDER
Eyebrow "RESULTADOS". H2 "Resultados que se ven". Subtitle "Desliza para comparar un ejemplo ilustrativo de diseño de sonrisa y blanqueamiento."
Build a custom slider: container with relative position, aspect-[4/3], max-w-3xl, rounded-3xl, overflow-hidden, select-none. The AFTER image fills the container; the BEFORE image (with the sepia filter from section 3) is layered on top and clipped using clip-path: inset(0 X% 0 0) where X = 100 - sliderPosition. A vertical white line with a circular handle (navy, white ChevronsLeftRight icon) sits at the slider position. State: position (0-100, default 50). Support mouse drag, touch drag (pointer events with setPointerCapture) AND keyboard (ArrowLeft/ArrowRight, role="slider", aria-valuenow, aria-label "Comparador antes y después"). Also overlay a "ANTES" chip (left) and "DESPUÉS" chip (right) in the top corners.
Under it, small muted italic note: "Imágenes referenciales. Los resultados varían según cada paciente y se definen tras la evaluación." and a secondary button "Quiero evaluar mi sonrisa" scrolling to #agendar and preselecting "Estética Dental".

4.9 Team (id="equipo", bg cream) — MANDATORY
Eyebrow "NUESTRO EQUIPO MÉDICO". H2 "Profesionales que te conocen por tu nombre". Subtitle "Atención cercana, explicaciones claras y un plan pensado para ti."
Two large cards side by side on md (stacked on mobile). Each card: white, rounded-3xl, border, shadow-sm, centered content.
- Avatar: 112px circle with a gradient (navy to teal), large serif white initials, a thin gold ring. Do NOT use any person photo.
- Card 1: initials "MD", name "Dra. Marleny de la Cruz", role label "Cirujano Dentista", specialty line "Atención integral, estética y rehabilitación oral", paragraph "Trato cercano y explicaciones claras en cada paso, para que te sientas segura y seguro durante todo tu tratamiento.", then small muted italic text with a Camera icon: "Espacio reservado para fotografía oficial".
- Card 2: initials "RF", name "Dr. Richar Flores Curo", role label "Cirujano Dentista", specialty line "Procedimientos clínicos y quirúrgicos", paragraph "Precisión, seguridad y cuidado en cada tratamiento, con una comunicación honesta sobre tus opciones.", and the same placeholder note: "Espacio reservado para fotografía oficial".
- Under both cards, a centered pill: "Evaluación con cámara intraoral de alta precisión" with a Camera icon.
Do not invent degrees, university names or license numbers.

4.10 Process (id="proceso", bg white)
Eyebrow "TU EXPERIENCIA". H2 "Así es tu experiencia en Molar 360".
Three steps in a row (stacked on mobile) with a numbered teal circle, connecting dashed line on md:
1. "Reserva en minutos" — "Elige especialidad, día y turno, o escríbenos si es una urgencia."
2. "Evaluación con cámara intraoral" — "Ves tu diagnóstico en pantalla, con total claridad."
3. "Plan a tu medida" — "Te explicamos opciones y tiempos para que decidas con tranquilidad."
Beside or below, show the clinic interior image (from section 3) in a rounded-3xl frame with a caption chip "Un espacio limpio, moderno y acogedor".

4.11 Testimonials (id="opiniones", bg teal-soft)
Eyebrow "OPINIONES". H2 "Lo que dicen nuestros pacientes". Above the cards: gold 5-star row + "4.9 en Google".
Three cards (a horizontally scroll-snap carousel on mobile, 3-col grid on md), each with 5 gold stars, quote, and author initials circle:
1. "Atención muy cálida y el consultorio impecable. Me explicaron todo con paciencia." — "Paciente de Miraflores"
2. "Llegué con un dolor fuerte y me atendieron con rapidez y profesionalismo." — "Paciente de urgencia"
3. "Mi hijo perdió el miedo al dentista. Se nota la dedicación de los doctores." — "Madre de paciente"
Small muted note below: "Testimonios ilustrativos para la vista previa."

4.12 Location (id="ubicacion", bg white)
Eyebrow "UBICACIÓN". H2 "Te esperamos en el corazón de Miraflores".
Two columns on md. Left: info cards with icons: MapPin "Calle Porta 170, Miraflores, Lima"; Navigation "A 1 cuadra del Parque Kennedy"; Clock "Urgencias 24/7 previa cita"; Smile "Atención personalizada". Buttons: "Agendar mi cita" (primary, scroll to #agendar) and "Urgencias 24/7" (coral).
Right: a stylized static map card built ONLY with Tailwind (no iframe, no external map script): rounded-3xl, teal-soft background with a subtle CSS grid pattern, a pulsing coral MapPin in the center and a white label card "Molar 360 · Calle Porta 170". Below it a text link "Cómo llegar" that opens https://www.google.com/maps/search/?api=1&query=Calle+Porta+170+Miraflores+Lima in a new tab with rel="noopener noreferrer".

4.13 FloatingUrgency
Fixed bottom-4 right-4 round-pill button (coral, white text, Siren icon, label "Urgencias 24/7" visible from sm, icon-only on mobile), subtle pulse animation, z-30. On click: scroll to #agendar and preselect "Urgencia dental". Respect safe-area insets on mobile.

4.14 Footer (navy-dark, white text)
Logo "Molar 360", line "Consultorio Dental Molar 360 · Odontología integral y estética dental", address "Calle Porta 170, Miraflores, Lima", quick anchor links to sections, and the divider line followed by:
"© Consultorio Dental Molar 360" and, discreet, small, muted: "Propuesta de Diseño Web - Vista Previa".

=====================================================
5. SAFE DEMO MODE (STRICT)
=====================================================
- NO real phone numbers, NO tel: or wa.me links, NO operational emails, NO mailto, NO payment gateways, NO legal text, NO "Libro de Reclamaciones", NO cookie banners, NO analytics, NO forms posting to any server, NO fetch/axios calls.
- All interactivity is local state only (useState/useMemo/useRef/useEffect for UI behavior).
- All buttons that mean "contact" scroll to the scheduler. The only external link allowed is the Google Maps search link in the Location section.
- The only confirmation in the whole site is the SuccessModal described above.

=====================================================
6. FINAL QUALITY CHECKLIST (verify before finishing)
=====================================================
- All 8 specialties are present with the exact names and copy: Ortodoncia, Estética Dental, Rehabilitación Oral, Prótesis Dentales, Endodoncia, Periodoncia, Cirugía Dental, Odontopediatría.
- Both doctors appear with "MD" and "RF" avatars and the note "Espacio reservado para fotografía oficial".
- The scheduler works end to end (specialty -> day -> turno -> datos -> modal) and resets after "Entendido".
- Before/After slider works with mouse, touch and keyboard.
- The page looks complete and polished at 375px, 768px and 1280px with no empty blocks, no horizontal scroll and no TypeScript or console errors.
- Every visible string is in Spanish.

ADDITIONAL TECHNICAL RULES (CRITICAL):

1. Clicking any "Urgencias 24/7" or "Tengo una urgencia dental" button must smoothly scroll to the appointment scheduler and automatically pre-select "Urgencia dental" in Step 1.

2. Build the Before/After comparison slider natively in React using useState and a draggable range slider overlaid on two high-quality dental smile Unsplash photos (do NOT use external slider libraries).

3. In the Location section ("Calle Porta 170, Miraflores"), create a clean visual location card with landmark references ("A 1 cuadra del Parque Kennedy") and hours—do NOT embed a Google Maps iframe or require any API key.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/79064fe5-6bd9-4458-adb8-296bcb2af910).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
