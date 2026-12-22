// @boundary: client (motivo: eventos)
"use client";

import { toast } from "sonner";

import { Notice } from "@/components/app/Notice";
import { Button } from "@/components/ui/button";

import { resetDemoProgress } from "../demo-progress";

export function DemoNotice() {
  return (
    <div className="bg-primary-soft grid grid-cols-[1fr_auto] items-center rounded-lg pr-2">
      <Notice kind="info" title="Datos de ejemplo">
        Hoy es jueves. El avance dura lo que esta pestaña.
      </Notice>
      <Button
        variant="link"
        onClick={() => {
          resetDemoProgress();
          toast("Ejemplo reiniciado");
        }}
      >
        Reiniciar
      </Button>
    </div>
  );
}
