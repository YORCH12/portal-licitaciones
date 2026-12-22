// @boundary: client (motivo: estado)
"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

import s from "./diseno.module.css";

const metas = [2, 3, 5];

const semana = [
  ["L", "lunes", true],
  ["M", "martes", true],
  ["M", "miércoles", false],
  ["J", "jueves", false],
  ["V", "viernes", false],
  ["S", "sábado", false],
  ["D", "domingo", false],
] as const;
const hechos = semana.filter(([, , hecho]) => hecho).length;

export function MetaDemo() {
  const [meta, setMeta] = useState(3);
  return (
    <div className={s.tarjeta}>
      <div className={s.entre}>
        <h3 className={s.subtitulo}>Meta semanal</h3>
        <p role="status" className={cn(s.menor, s.cifras, s.fuerte)}>
          {hechos >= meta ? "Meta cumplida" : `${hechos} de ${meta} días`}
        </p>
      </div>
      <ul className={s.semana}>
        {semana.map(([letra, dia, hecho]) => (
          <li key={dia} className={s.dia} data-hecho={hecho}>
            <span className={s.diaMarca}>
              {hecho ? <Check size={16} weight="bold" aria-hidden /> : null}
            </span>
            <span aria-hidden>{letra}</span>
            <span className="sr-only">
              {dia}: {hecho ? "estudiaste" : "sin actividad"}
            </span>
          </li>
        ))}
      </ul>
      <fieldset className={s.segmentos}>
        <legend className="sr-only">Días de estudio por semana</legend>
        {metas.map((dias) => (
          <label key={dias} className={s.segmento}>
            <input
              type="radio"
              name="meta"
              value={dias}
              checked={dias === meta}
              onChange={() => setMeta(dias)}
              className="sr-only"
            />
            {dias} días
          </label>
        ))}
      </fieldset>
    </div>
  );
}
