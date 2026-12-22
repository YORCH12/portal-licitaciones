// @boundary: client (motivo: eventos)
"use client";

import { Copy } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function CopyQuestionsButton({ text }: { text: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast("Preguntas copiadas");
    } catch {
      toast("No se pudo copiar. Selecciona el texto y cópialo a mano.");
    }
  };

  return (
    <Button variant="outline" onClick={copy}>
      <Copy size={18} aria-hidden /> Copiar
    </Button>
  );
}
