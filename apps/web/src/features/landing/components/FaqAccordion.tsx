// @boundary: client (motivo: eventos)
"use client";

// Respuestas provisionales, pendientes de revisión legal.
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Qué necesito para empezar?",
    a: "Una cuenta y una suscripción activa. Las clases se ven desde el navegador, sin instalar nada.",
  },
  {
    q: "¿Puedo ver las clases en el celular?",
    a: "Sí. El portal funciona en celular, tableta y computadora, y retomas donde te quedaste.",
  },
  {
    q: "¿Qué documentos analiza la IA?",
    a: "Bases de licitación en PDF con texto seleccionable. Los escaneos de baja calidad pueden dar resultados incompletos.",
  },
  {
    q: "¿Qué pasa con mis documentos?",
    a: "Se usan solo para generar tu análisis. Puedes borrarlos desde tu cuenta cuando quieras.",
  },
  {
    q: "¿Cómo cancelo?",
    a: "Desde Cuenta, en Administrar suscripción. Conservas el acceso hasta el fin del periodo pagado.",
  },
  {
    q: "¿Hay factura?",
    a: "Sí. Capturas tus datos fiscales en tu cuenta y la factura se emite con cada cobro.",
  },
];

export function FaqAccordion() {
  return (
    <Accordion className="divide-border border-border divide-y border-y">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="border-0">
          <AccordionTrigger className="py-5 text-left text-base font-medium">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground max-w-[65ch] pb-5">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
