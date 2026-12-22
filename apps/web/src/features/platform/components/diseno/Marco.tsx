// @boundary: client (motivo: estado)
"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { ThemeToggle } from "@/components/app/ThemeToggle";
import { cn } from "@/lib/utils";

import s from "./diseno.module.css";
import { ids, paletas, type PaletaId } from "./paleta";

const PaletaContexto = createContext<PaletaId>("A");

export function usePaleta(): PaletaId {
  return useContext(PaletaContexto);
}

// Aplica la paleta elegida a toda la muestra y fija el selector arriba.
export function Marco({ children }: { children: ReactNode }) {
  const [id, setId] = useState<PaletaId>("A");
  return (
    <PaletaContexto value={id}>
      <div className={cn("guia", s.guia)} data-paleta={id}>
        <div className={s.barra}>
          <div className={cn(s.contenedor, s.barraFila)}>
            <fieldset className={s.paletas}>
              <legend className="sr-only">Paleta</legend>
              {ids.map((opcion) => {
                const { nombre, colores } = paletas[opcion];
                return (
                  <label key={opcion} className={s.opcion}>
                    <input
                      type="radio"
                      name="paleta"
                      value={opcion}
                      checked={opcion === id}
                      onChange={() => setId(opcion)}
                      className="sr-only"
                    />
                    <span aria-hidden className={s.fichas}>
                      {(["principal", "enlace", "cinta"] as const).map((c) => (
                        <span
                          key={c}
                          style={{ background: colores[c].claro }}
                        />
                      ))}
                    </span>
                    <span>
                      {opcion}
                      <span className={s.opcionNombre}> {nombre}</span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <ThemeToggle />
          </div>
          <p aria-hidden className={cn(s.contenedor, s.barraNombre)}>
            {paletas[id].nombre}
          </p>
        </div>
        {children}
      </div>
    </PaletaContexto>
  );
}
