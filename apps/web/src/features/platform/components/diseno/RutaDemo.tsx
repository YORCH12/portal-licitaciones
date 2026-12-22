// @boundary: client (motivo: estado)
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Play } from "@phosphor-icons/react/dist/ssr";

import { Mascot } from "@/components/app/Mascot";
import { cn } from "@/lib/utils";

import s from "./diseno.module.css";
import { Boton, Flexometro } from "./piezas";

const lecciones = [
  { titulo: "Estructura de unas bases", minutos: 22 },
  { titulo: "Plazos, garantías y penalizaciones", minutos: 27 },
  { titulo: "Junta de aclaraciones: qué preguntar", minutos: 19 },
  { titulo: "Matriz de riesgos de una licitación", minutos: 24 },
];
const total = lecciones.length;
const iniciales = [0, 1];

// Primera lección sin ver, o -1 si ya no queda ninguna.
function pendiente(vistas: number[]): number {
  return lecciones.findIndex((_, i) => !vistas.includes(i));
}

export function RutaDemo() {
  const [vistas, setVistas] = useState(iniciales);
  const [elegida, setElegida] = useState(pendiente(iniciales));
  const [anuncio, setAnuncio] = useState("");
  const actual = pendiente(vistas);
  // Sin lección elegida se muestra el cierre del curso.
  const cierre = elegida === -1;
  const leccion = lecciones[elegida];

  // El botón presionado desaparece al terminar y al reiniciar: el foco pasa al
  // título nuevo para no perder el lugar con teclado.
  const titulo = useRef<HTMLHeadingElement>(null);
  const moverFoco = useRef(false);
  useEffect(() => {
    if (moverFoco.current) titulo.current?.focus();
    moverFoco.current = false;
  }, [elegida, vistas]);

  function marcarVista() {
    const nuevas = [...vistas, elegida];
    const siguiente = pendiente(nuevas);
    setVistas(nuevas);
    setElegida(siguiente);
    moverFoco.current = siguiente === -1;
    setAnuncio(
      siguiente === -1
        ? "Curso terminado."
        : `Lección vista. ${nuevas.length} de ${total}.`,
    );
  }

  function reiniciar() {
    setVistas(iniciales);
    setElegida(pendiente(iniciales));
    moverFoco.current = true;
    setAnuncio("");
  }

  return (
    <div className={s.rutaColumnas}>
      <div className={cn(s.tarjeta, s.ruta)}>
        <div className={s.rutaCabecera}>
          <Flexometro
            etiqueta="Lectura de bases"
            hechas={vistas.length}
            total={total}
          />
        </div>
        <ol aria-label="Lecciones del curso">
          {lecciones.map((l, i) => {
            const estado = vistas.includes(i)
              ? "vista"
              : i === actual
                ? "actual"
                : "por-ver";
            return (
              <li key={l.titulo} className={s.paso} data-estado={estado}>
                <button
                  type="button"
                  className={s.pasoBoton}
                  aria-current={i === elegida ? "true" : undefined}
                  onClick={() => setElegida(i)}
                >
                  <span className={s.nodo}>
                    {estado === "vista" ? (
                      <Check size={16} weight="bold" aria-hidden />
                    ) : estado === "actual" ? (
                      <Play size={14} weight="fill" aria-hidden />
                    ) : (
                      <span aria-hidden>{i + 1}</span>
                    )}
                  </span>
                  <span className={s.pasoTitulo}>{l.titulo}</span>
                  <span className={cn(s.menor, s.suave, s.cifras)}>
                    {l.minutos} min
                  </span>
                  <span className="sr-only">
                    {estado === "vista"
                      ? ", vista"
                      : estado === "actual"
                        ? ", sigue esta"
                        : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={cn(s.tarjeta, s.panel)}>
        {cierre ? (
          <div className={s.cierre}>
            <div className={s.pedestal}>
              <Mascot pose="cheer" size="sm" />
            </div>
            <h3 ref={titulo} tabIndex={-1} className={s.subtitulo}>
              Curso terminado
            </h3>
            <p className={cn(s.suave, s.cifras)}>4 lecciones, 1 h 32 min</p>
            <Boton variante="secundario" onClick={reiniciar}>
              Repetir la muestra
            </Boton>
          </div>
        ) : (
          <>
            <p className={cn(s.menor, s.suave, s.cifras)}>
              Lección {elegida + 1}, {leccion?.minutos} min
            </p>
            <h3 ref={titulo} tabIndex={-1} className={s.subtitulo}>
              {leccion?.titulo}
            </h3>
            {actual === -1 ? (
              <Boton variante="secundario" onClick={reiniciar}>
                Repetir la muestra
              </Boton>
            ) : vistas.includes(elegida) ? (
              <Boton variante="secundario" onClick={() => setElegida(actual)}>
                Ir a la lección {actual + 1}
              </Boton>
            ) : (
              <Boton onClick={marcarVista}>
                <Check size={20} weight="bold" aria-hidden />
                Marcar como vista
              </Boton>
            )}
          </>
        )}
        <p role="status" className="sr-only">
          {anuncio}
        </p>
      </div>
    </div>
  );
}
