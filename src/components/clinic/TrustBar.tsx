const trustMetrics = [
  { value: "4.9★", label: "Valoración en Google" },
  { value: "8", label: "Especialidades en un solo lugar" },
  { value: "24/7", label: "Urgencias previa cita" },
  { value: "1 cuadra", label: "Del Parque Kennedy" },
];

export function TrustBar() {
  return (
    <section className="bg-navy py-8 text-primary-foreground sm:py-10" aria-label="Datos de Molar 360">
      <div className="page-container grid grid-cols-2 divide-x divide-y divide-primary-foreground/15 md:grid-cols-4 md:divide-y-0">
        {trustMetrics.map((metric, index) => (
          <div
            key={metric.value}
            className={`flex min-h-24 flex-col items-center justify-center px-3 py-4 text-center ${index % 2 === 0 ? "md:border-l-0" : ""}`}
          >
            <p className="font-serif text-2xl font-bold text-teal-light sm:text-3xl">{metric.value}</p>
            <p className="mt-1 text-xs leading-snug text-primary-foreground/80 sm:text-sm">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}