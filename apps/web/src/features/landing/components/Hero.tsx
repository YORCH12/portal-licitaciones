// @boundary: server
import { AppLink } from "@/components/app/AppLink";
import { AccessButton } from "@/components/app/AccessButton";
import { buttonVariants } from "@/components/ui/button";
import { BasesReader } from "./BasesReader";

export function Hero() {
  return (
    <section
      id="analizador"
      className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 md:px-6 lg:grid-cols-[5fr_7fr] lg:gap-12"
    >
      <div className="grid gap-6">
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight md:text-5xl lg:text-3xl xl:text-4xl">
          Aprende a ganar licitaciones de obra, paso a paso
        </h1>
        <p className="text-muted-foreground max-w-[65ch] text-lg leading-relaxed">
          Te acompañamos con clases en video, formatos listos para usar y un
          analizador con IA que te avisa de los riesgos en tus bases antes de
          ofertar.
        </p>
        <div className="flex flex-wrap gap-3">
          <AccessButton action="subscribe" size="lg" />
          <AppLink
            href="/#temario"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Ver temario
          </AppLink>
        </div>
      </div>
      <BasesReader />
    </section>
  );
}
