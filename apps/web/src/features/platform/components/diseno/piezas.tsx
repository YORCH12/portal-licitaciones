// @boundary: server
// Piezas de muestra de la guía. En R03 pasan a components/ui y components/app.
import type { ComponentProps, ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import {
  CheckCircle,
  Info,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

import s from "./diseno.module.css";

const variantes = {
  principal: s.principal,
  secundario: s.secundario,
  borrar: s.borrar,
  texto: s.textoSolo,
} as const;

interface BotonProps extends ComponentProps<"button"> {
  variante?: keyof typeof variantes;
  // Fija un estado para poder mostrarlo en la guía.
  muestra?: "presionado" | "foco";
}

export function Boton({
  variante = "principal",
  muestra,
  className,
  ...props
}: BotonProps) {
  return (
    <button
      type="button"
      data-muestra={muestra}
      className={cn(s.boton, variantes[variante], className)}
      {...props}
    />
  );
}

export function Seccion({
  id,
  titulo,
  intro,
  children,
}: {
  id: string;
  titulo: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={s.seccion}>
      <div className={s.intro}>
        <h2 id={`${id}-titulo`} className={s.titulo}>
          {titulo}
        </h2>
        {intro ? <p className={s.suave}>{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function Flexometro({
  etiqueta,
  hechas,
  total,
}: {
  etiqueta: string;
  hechas: number;
  total: number;
}) {
  const porcentaje = total > 0 ? (hechas / total) * 100 : 0;
  return (
    <div className={s.pila} style={{ gap: "0.375rem" }}>
      <div className={s.fila} style={{ justifyContent: "space-between" }}>
        <span style={{ fontWeight: 600 }}>{etiqueta}</span>
        <span className={cn(s.menor, s.cifras)}>
          {hechas} de {total} lecciones
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={etiqueta}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={hechas}
        aria-valuetext={`${hechas} de ${total} lecciones`}
        className={s.flexometro}
      >
        <div
          className={s.cinta}
          data-vacia={hechas === 0}
          style={{ width: `${porcentaje}%` }}
        />
      </div>
    </div>
  );
}

// Medalla discreta: una tuerca de línea; rellena solo cuando ya se obtuvo.
export function Tuerca({
  icono: Icono,
  ganado,
}: {
  icono: Icon;
  ganado: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 44"
      className={s.tuerca}
      data-ganado={ganado}
      aria-hidden
    >
      <polygon points="20,2 38,12 38,32 20,42 2,32 2,12" />
      <Icono x={11} y={13} size={18} weight="bold" />
    </svg>
  );
}

const avisos = {
  info: { icono: Info, fondo: "enlace-suave", color: "enlace" },
  exito: { icono: CheckCircle, fondo: "exito-suave", color: "exito" },
  atencion: { icono: WarningCircle, fondo: "aviso-suave", color: "tinta" },
  error: { icono: XCircle, fondo: "error-suave", color: "error" },
} as const;

export function Aviso({
  tipo,
  titulo,
  children,
}: {
  tipo: keyof typeof avisos;
  titulo: string;
  children?: ReactNode;
}) {
  const { icono: Icono, fondo, color } = avisos[tipo];
  return (
    <div className={s.aviso} style={{ background: `var(--g-${fondo})` }}>
      <Icono
        size={22}
        weight="fill"
        aria-hidden
        style={{ color: `var(--g-${color})` }}
      />
      <div>
        <p style={{ fontWeight: 700 }}>{titulo}</p>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}
