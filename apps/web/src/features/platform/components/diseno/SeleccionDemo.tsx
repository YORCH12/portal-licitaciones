// @boundary: client (motivo: estado)
"use client";

import { useState } from "react";
import { CheckCircle, Circle } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

import s from "./diseno.module.css";

const metas = [
  { dias: 2, texto: "Para semanas con entrega" },
  { dias: 3, texto: "Un ritmo cómodo" },
  { dias: 5, texto: "Quieres terminar pronto" },
];

export function SeleccionDemo() {
  const [dias, setDias] = useState(3);
  return (
    <div role="group" aria-label="Tu meta semanal" className={s.pila}>
      {metas.map((m) => {
        const activa = m.dias === dias;
        const Icono = activa ? CheckCircle : Circle;
        return (
          <button
            key={m.dias}
            type="button"
            aria-pressed={activa}
            onClick={() => setDias(m.dias)}
            className={cn(s.tarjeta, s.tarjetaAccion)}
            style={{ gridTemplateColumns: "1fr auto", alignItems: "center" }}
          >
            <span>
              <span className={s.pasoTitulo}>{m.dias} días por semana</span>
              <br />
              <span className={s.suave}>{m.texto}</span>
            </span>
            <Icono
              size={28}
              weight={activa ? "fill" : "regular"}
              aria-hidden
              style={{
                color: `var(--g-${activa ? "overol" : "linea-fuerte"})`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
