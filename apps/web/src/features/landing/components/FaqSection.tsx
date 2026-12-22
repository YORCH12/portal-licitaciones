// @boundary: server
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  return (
    <section id="preguntas" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto grid max-w-3xl gap-8 px-4 py-20 md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Tus dudas, resueltas
        </h2>
        <FaqAccordion />
      </div>
    </section>
  );
}
