// @boundary: server
import { FilePdf, FileXls, FileText } from "@phosphor-icons/react/dist/ssr";
import { AppImage } from "@/components/app/AppImage";
import { Mascot } from "@/components/app/Mascot";

export function BentoSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 md:px-6">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Todo lo que necesitas para licitar, junto
      </h2>
      <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
        <article className="border-border bg-card grid overflow-hidden rounded-lg border lg:col-span-2 lg:row-span-2 lg:grid-rows-[1fr_auto]">
          <AppImage
            src="/images/obra-clases.jpg"
            alt="Obra en construcción con estructura de concreto y grúa"
            width={1200}
            height={912}
            className="h-64 w-full object-cover lg:h-full"
          />
          <div className="grid gap-2 p-6">
            <h3 className="text-xl font-semibold">Clases grabadas</h3>
            <p className="text-muted-foreground">
              Míralas a tu ritmo, desde donde estés. Siempre retomas donde te
              quedaste.
            </p>
          </div>
        </article>
        <article className="bg-primary text-primary-foreground grid grid-cols-[1fr_auto] items-end gap-4 rounded-lg p-6">
          <div className="grid gap-2">
            <h3 className="text-xl font-semibold">
              Analizador de bases con IA
            </h3>
            <p>
              Sube tu PDF y te damos un resumen, los riesgos y las preguntas
              para la junta de aclaraciones.
            </p>
          </div>
          <Mascot pose="read" size="sm" className="h-20 w-20 object-contain" />
        </article>
        <article className="border-border bg-muted grid content-between gap-6 rounded-lg border p-6">
          <div className="text-muted-foreground flex gap-3" aria-hidden>
            <FilePdf size={32} />
            <FileXls size={32} />
            <FileText size={32} />
          </div>
          <div className="grid gap-2">
            <h3 className="text-xl font-semibold">Biblioteca de formatos</h3>
            <p className="text-muted-foreground">
              Plantillas en Excel, guías en PDF y bases de ejemplo, listas para
              que las descargues.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
