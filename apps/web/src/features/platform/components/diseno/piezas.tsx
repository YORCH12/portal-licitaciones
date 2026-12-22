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

import { Mascot, type MascotPose } from "@/components/app/Mascot";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

import s from "./diseno.module.css";

const variantes = {
  principal: s.principal,
  secundario: s.secundario,
  azul: s.azul,
  verde: s.verde,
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
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={s.seccion}>
      <div className={s.intro}>
        <h2 id={`${id}-titulo`} className={s.titulo}>
          {titulo}
        </h2>
        <p className={s.suave}>{intro}</p>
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

export function Dialogo({
  pose,
  children,
}: {
  pose: MascotPose;
  children: ReactNode;
}) {
  return (
    <div className={s.dialogo}>
      <div className={s.pedestal}>
        <Mascot pose={pose} size="sm" />
      </div>
      <div className={s.globo}>
        <p className={s.menor} style={{ fontWeight: 700 }}>
          {brand.mascot.name}
        </p>
        <p>{children}</p>
      </div>
    </div>
  );
}

export function Tuerca({
  icono: Icono,
  ganado,
}: {
  icono: Icon;
  ganado: boolean;
}) {
  const hexagono = "36,2 68,20 68,52 36,70 4,52 4,20";
  return (
    <svg
      viewBox="0 0 72 76"
      className={s.tuerca}
      data-ganado={ganado}
      aria-hidden
    >
      <polygon
        className={s.tuercaCanto}
        points={hexagono}
        transform="translate(0 5)"
      />
      <polygon className={s.tuercaCara} points={hexagono} />
      <Icono x={20} y={20} size={32} weight="bold" className={s.tuercaIcono} />
    </svg>
  );
}

const avisos = {
  info: { icono: Info, fondo: "overol-suave", color: "overol" },
  exito: { icono: CheckCircle, fondo: "visto-suave", color: "visto" },
  atencion: { icono: WarningCircle, fondo: "casco-suave", color: "tinta" },
  error: { icono: XCircle, fondo: "teja-suave", color: "teja" },
} as const;

export function Aviso({
  tipo,
  titulo,
  children,
}: {
  tipo: keyof typeof avisos;
  titulo: string;
  children: ReactNode;
}) {
  const { icono: Icono, fondo, color } = avisos[tipo];
  return (
    <div className={s.aviso} style={{ background: `var(--g-${fondo})` }}>
      <Icono
        size={24}
        weight="fill"
        aria-hidden
        style={{ color: `var(--g-${color})` }}
      />
      <div>
        <p style={{ fontWeight: 700 }}>{titulo}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}
