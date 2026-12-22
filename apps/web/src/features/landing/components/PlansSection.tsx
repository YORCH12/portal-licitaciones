// @boundary: server
import { Check } from "@phosphor-icons/react/dist/ssr";
import type { Plan } from "@/types/domain";
import { PlanSelector } from "./PlanSelector";

const included = [
  "Acceso a todas las clases",
  "Descarga de formatos y bases de ejemplo",
  "Analizador con IA, con límite mensual según tu plan",
  "Actualizaciones de contenido",
  "Cancelación desde tu cuenta",
];

export function PlansSection({ plans }: { plans: Plan[] }) {
  return (
    <section id="planes" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-20 md:grid-cols-[5fr_7fr] md:px-6">
        <div className="grid gap-6">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Lo que incluye tu membresía hoy
          </h2>
          <ul className="grid gap-3">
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
          <p className="text-muted-foreground text-sm">
            Lo anunciado como «Próximamente» no está incluido en este precio.
          </p>
        </div>
        <PlanSelector plans={plans} />
      </div>
    </section>
  );
}
