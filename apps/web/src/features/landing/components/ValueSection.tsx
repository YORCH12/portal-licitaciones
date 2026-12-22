// @boundary: server
// Texto de docs/propuesta-valor.md. Lo que no existe va como «Próximamente»,
// sin fecha y fuera del precio.
import { Check } from "@phosphor-icons/react/dist/ssr";

import { Badge } from "@/components/ui/badge";

const included = [
  "Clases en video",
  "Formatos para descargar",
  "Analizador de bases con IA: señala riesgos antes de ofertar",
];

const upcoming = [
  {
    title: "Para cada licitación",
    items: [
      "Checklist de requisitos a partir de las bases, con responsable y fecha",
      "Revisión antes de entregar: documentos faltantes, vencidos o inconsistentes",
      "Calendario del concurso con avisos",
      "Llenado de cartas y formatos con los datos de tu empresa",
      "Apoyo en precios unitarios",
    ],
  },
  {
    title: "Para mantenerte al día",
    items: [
      "Avisos de convocatorias por estado, especialidad y monto, según lo que permitan consultar las fuentes oficiales",
      "Análisis de fallos: quién ganó, con qué monto y por qué se desechó a otros",
    ],
  },
  {
    title: "Para aprender",
    items: [
      "Simulador de licitación evaluado con IA",
      "Retos cortos, meta semanal y constancias verificables",
      "Tutor con IA que cita el minuto de la clase",
    ],
  },
];

const extraCost = [
  "Sesiones en vivo y revisión de propuestas por un experto",
  "Plan para empresas, con varios usuarios y expediente compartido",
];

export function ValueSection() {
  return (
    <section
      id="por-que"
      aria-labelledby="por-que-titulo"
      className="border-border scroll-mt-20 border-t"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:px-6">
        <div className="grid gap-3">
          <h2
            id="por-que-titulo"
            className="text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Por qué vale la pena
          </h2>
          <p className="text-muted-foreground max-w-[62ch]">
            Los cursos te preparan. Las herramientas buscan acompañarte en cada
            licitación, para presentar mejores propuestas y evitar que las
            desechen.
          </p>
        </div>

        <div className="border-border bg-card grid gap-4 rounded-xl border p-5">
          <h3 className="text-lg font-semibold">Incluido en la suscripción</h3>
          <ul className="grid gap-3 md:grid-cols-3">
            {included.map((item) => (
              <li
                key={item}
                className="grid grid-cols-[20px_1fr] items-start gap-3"
              >
                <Check size={20} className="text-success" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-input grid gap-6 rounded-xl border border-dashed p-5">
          <div className="grid justify-items-start gap-2">
            <h3>
              <Badge variant="outline" className="h-auto text-sm">
                Próximamente
              </Badge>
            </h3>
            <p className="text-muted-foreground text-sm">
              Todavía no está disponible y no forma parte del precio actual.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {upcoming.map((group) => (
              <div key={group.title} className="grid content-start gap-2">
                <h4 className="font-semibold">{group.title}</h4>
                <ul className="marker:text-muted-foreground grid list-disc gap-2 pl-5 text-sm">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-border grid gap-2 border-t pt-5">
            <h4 className="font-semibold">Próximamente, con costo aparte</h4>
            <ul className="marker:text-muted-foreground grid list-disc gap-2 pl-5 text-sm">
              {extraCost.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
