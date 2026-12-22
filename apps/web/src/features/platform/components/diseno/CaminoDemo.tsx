// @boundary: client (motivo: estado)
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, FlagCheckered, Play } from "@phosphor-icons/react/dist/ssr";

import { Mascot } from "@/components/app/Mascot";
import { cn } from "@/lib/utils";

import s from "./diseno.module.css";
import { Boton, Dialogo, Flexometro } from "./piezas";

const lecciones = [
  { titulo: "Estructura de unas bases", minutos: 22 },
  { titulo: "Plazos, garantías y penalizaciones", minutos: 27 },
  { titulo: "Junta de aclaraciones: qué preguntar", minutos: 19 },
  { titulo: "Matriz de riesgos de una licitación", minutos: 24 },
];
const total = lecciones.length;
const inicial = 2;

// Desplazamiento horizontal de cada losa, en píxeles.
const xs = [0, 36, 72, 36, 0];
const alto = 116;

const colores = ["casco", "overol", "visto", "teja"] as const;
const confeti = Array.from({ length: 12 }, (_, i) => {
  // Abanico hacia arriba y a los lados, para no tapar el texto de abajo.
  const angulo = Math.PI + (i / 11) * Math.PI;
  return {
    color: colores[i % colores.length],
    dx: Math.round(Math.cos(angulo) * 150),
    dy: Math.round(Math.sin(angulo) * 85),
  };
});

function Trazo({ i, hecho }: { i: number; hecho: boolean }) {
  const desde = xs[i] ?? 0;
  const dx = (xs[i + 1] ?? 0) - desde;
  const giro = Math.sign(dx) * 10;
  // Baja, dobla en ángulo recto como el trazo de un plano y vuelve a bajar.
  const quiebre = 60;
  return (
    <svg
      aria-hidden
      className={s.trazo}
      data-hecho={hecho}
      width="1"
      height={alto}
      style={{ marginLeft: desde }}
    >
      <path
        d={`M0 0 V${quiebre - 10} Q0 ${quiebre} ${giro} ${quiebre} H${dx - giro} Q${dx} ${quiebre} ${dx} ${quiebre + 10} V${alto}`}
      />
    </svg>
  );
}

export function CaminoDemo() {
  const [vistas, setVistas] = useState(inicial);
  const [elegida, setElegida] = useState(inicial);
  const terminado = vistas === total;
  const leccion = lecciones[elegida];

  // El botón presionado desaparece al terminar y al reiniciar: el foco pasa al
  // título nuevo para no perder el lugar con teclado.
  const titulo = useRef<HTMLHeadingElement>(null);
  const antes = useRef(terminado);
  useEffect(() => {
    if (antes.current !== terminado) titulo.current?.focus();
    antes.current = terminado;
  }, [terminado]);

  function marcarVista() {
    const siguiente = Math.min(vistas + 1, total);
    setVistas(siguiente);
    setElegida(Math.min(siguiente, total - 1));
  }

  function reiniciar() {
    setVistas(inicial);
    setElegida(inicial);
  }

  return (
    <div className={s.dosColumnas}>
      <ol className={s.camino} aria-label="Lecciones del curso">
        {lecciones.map((l, i) => {
          const estado =
            i < vistas ? "vista" : i === vistas ? "actual" : "por-ver";
          return (
            <li
              key={l.titulo}
              className={s.tramo}
              style={{ "--x": xs[i] } as CSSProperties}
            >
              <Trazo i={i} hecho={i < vistas} />
              <button
                type="button"
                className={cn(s.paso, s.pasoAccion)}
                data-estado={estado}
                aria-current={estado === "actual" ? "step" : undefined}
                onClick={() => setElegida(i)}
              >
                <span className={s.losa}>
                  {estado === "vista" ? (
                    <Check size={32} weight="bold" aria-hidden />
                  ) : estado === "actual" ? (
                    <Play size={30} weight="fill" aria-hidden />
                  ) : (
                    <span aria-hidden>{i + 1}</span>
                  )}
                </span>
                <span className={s.pasoTexto}>
                  <span className={s.pasoTitulo}>{l.titulo}</span>
                  <span className={cn(s.menor, s.suave)}>
                    {estado === "vista"
                      ? "Vista"
                      : estado === "actual"
                        ? `Sigue aquí, ${l.minutos} min`
                        : `${l.minutos} min`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        <li className={s.tramo} style={{ "--x": 0 } as CSSProperties}>
          <div
            className={cn(s.paso, s.pasoFinal)}
            data-estado={terminado ? "vista" : "por-ver"}
          >
            <span className={s.losa}>
              <FlagCheckered size={32} weight="bold" aria-hidden />
            </span>
            <span className={s.pasoTexto}>
              <span className={s.pasoTitulo}>Curso terminado</span>
              <span className={cn(s.menor, s.suave)}>
                {terminado ? "Lo lograste" : `Faltan ${total - vistas}`}
              </span>
            </span>
          </div>
        </li>
      </ol>

      <div className={s.pila} style={{ gap: "1.25rem" }}>
        <div className={s.tarjeta}>
          <Flexometro
            etiqueta="Lectura de bases"
            hechas={vistas}
            total={total}
          />
          {terminado ? (
            <div className={s.fiesta}>
              <div className={s.fiestaMascota}>
                {confeti.map((c, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className={s.confeti}
                    style={
                      {
                        background: `var(--g-${c.color})`,
                        "--dx": `${c.dx}px`,
                        "--dy": `${c.dy}px`,
                      } as CSSProperties
                    }
                  />
                ))}

                <div className={s.pedestal}>
                  <Mascot pose="cheer" size="md" />
                </div>
              </div>
              <h3 ref={titulo} tabIndex={-1} className={s.subtitulo}>
                Terminaste el curso
              </h3>
              <p>Ya sabes qué buscar primero cuando te llegan unas bases.</p>
              <Boton variante="secundario" onClick={reiniciar}>
                Repetir la muestra
              </Boton>
            </div>
          ) : (
            <>
              <h3 ref={titulo} tabIndex={-1} className={s.subtitulo}>
                {leccion?.titulo}
              </h3>
              <p className={s.suave}>
                Lección {elegida + 1}, {leccion?.minutos} minutos. Puedes abrir
                cualquiera: el camino sugiere un orden, no cierra lecciones.
              </p>
              {elegida === vistas ? (
                <Boton className={s.ancho} onClick={marcarVista}>
                  <Check size={20} weight="bold" aria-hidden />
                  Marcar como vista
                </Boton>
              ) : (
                <Boton
                  variante="secundario"
                  className={s.ancho}
                  onClick={() => setElegida(vistas)}
                >
                  Volver a donde ibas
                </Boton>
              )}
            </>
          )}
        </div>
        {terminado ? null : (
          <Dialogo pose="read">
            Lleva tus dudas por escrito a la junta de aclaraciones. Lo que no
            queda en el acta no cuenta.
          </Dialogo>
        )}
        <p role="status" className="sr-only">
          {vistas === inicial
            ? ""
            : terminado
              ? "Terminaste el curso."
              : `Lección vista. Llevas ${vistas} de ${total}.`}
        </p>
      </div>
    </div>
  );
}
