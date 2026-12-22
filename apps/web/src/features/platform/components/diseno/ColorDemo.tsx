// @boundary: client (motivo: contexto)
"use client";

import { cn } from "@/lib/utils";

import s from "./diseno.module.css";
import { usePaleta } from "./Marco";
import {
  cifra,
  contrasteDelPar,
  paletas,
  pares,
  type Color,
  type Modo,
} from "./paleta";

const familias: { nombre: string; colores: Color[] }[] = [
  {
    nombre: "Base",
    colores: ["fondo", "superficie", "hundido", "tinta", "tinta-suave"],
  },
  { nombre: "Marca", colores: ["principal", "enlace", "cinta"] },
  { nombre: "Estados", colores: ["exito", "error", "aviso-suave"] },
];

const modos: Modo[] = ["claro", "oscuro"];

export function ColorDemo() {
  const id = usePaleta();
  const { nombre, colores } = paletas[id];
  return (
    <>
      <div className={s.rejilla}>
        {familias.map((f) => (
          <div key={f.nombre} className={s.tarjeta}>
            <h3 className={s.subtitulo}>{f.nombre}</h3>
            <ul className={s.pila}>
              {f.colores.map((c) => (
                <li key={c} className={s.muestra}>
                  <span aria-hidden className={s.muestraColor}>
                    {modos.map((m) => (
                      <span key={m} style={{ background: colores[c][m] }} />
                    ))}
                  </span>
                  <span>
                    <span className={s.fuerte}>{c}</span>
                    <br />
                    <span className={cn(s.menor, s.suave, s.cifras)}>
                      {colores[c].claro} / {colores[c].oscuro}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <details className={s.detalle}>
        <summary>Contraste de {nombre}</summary>
        <div
          className={s.tablaMarco}
          role="region"
          aria-label={`Contraste de ${nombre}`}
          tabIndex={0}
        >
          <table className={s.tabla}>
            <thead>
              <tr>
                <th scope="col">Uso</th>
                <th scope="col">Claro</th>
                <th scope="col">Oscuro</th>
                <th scope="col">Mínimo</th>
              </tr>
            </thead>
            <tbody>
              {pares.map((par) => (
                <tr key={par.uso}>
                  <th scope="row">{par.uso}</th>
                  {modos.map((m) => (
                    <td key={m} className={s.cifras}>
                      <span
                        aria-hidden
                        className={s.parMuestra}
                        style={{
                          background: colores[par.fondo][m],
                          color: colores[par.frente][m],
                        }}
                      >
                        Aa
                      </span>
                      {cifra(contrasteDelPar(id, par, m))}
                    </td>
                  ))}
                  <td className={s.cifras}>{par.minimo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
