// @vitest-environment node
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

// Lee los tokens reales: si alguien cambia un color en globals.css y deja de
// cumplir WCAG 2.1 AA, esta prueba falla.
const css = readFileSync(
  fileURLToPath(new URL("./globals.css", import.meta.url)),
  "utf8",
);

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`\n${selector} {`);
  if (start === -1) throw new Error(`Falta ${selector} en globals.css`);
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]),
  );
}

const root = block(":root");
const dark = block(".dark");
const modes = { claro: root, oscuro: { ...root, ...dark } };
type Mode = keyof typeof modes;
const modeNames = Object.keys(modes) as Mode[];

function color(token: string, mode: Mode): string {
  const value = modes[mode][token];
  const alias = value?.match(/^var\(--([\w-]+)\)$/)?.[1];
  if (alias) return color(alias, mode);
  if (!value || !/^#[0-9a-f]{6}$/.test(value)) {
    throw new Error(`--${token} no es un color #rrggbb en ${mode}: ${value}`);
  }
  return value;
}

function linear(hex: string): [number, number, number] {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return [channel(1), channel(3), channel(5)];
}

function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, bl] = linear(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

// Distancia en OKLab: por debajo de 0.1, dos colores se confunden de un vistazo.
function distance(a: string, b: string): number {
  const lab = (hex: string) => {
    const [r, g, bl] = linear(hex);
    const l = Math.cbrt(
      0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl,
    );
    const m = Math.cbrt(
      0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl,
    );
    const s = Math.cbrt(
      0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl,
    );
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const [x, y] = [lab(a), lab(b)];
  return Math.hypot(...x.map((v, i) => v - (y[i] ?? 0)));
}

// Mínimo 4.5 para texto y 3 para iconos, bordes de control y foco.
const pairs: [use: string, front: string, back: string, min: 4.5 | 3][] = [
  ["Texto sobre el fondo", "foreground", "background", 4.5],
  ["Texto en tarjeta", "card-foreground", "card", 4.5],
  ["Texto en menús", "popover-foreground", "popover", 4.5],
  ["Texto en zona hundida", "secondary-foreground", "secondary", 4.5],
  ["Texto en opción señalada", "accent-foreground", "accent", 4.5],
  ["Texto sobre realce", "foreground", "sky", 4.5],
  ["Texto secundario sobre el fondo", "muted-foreground", "background", 4.5],
  ["Texto secundario en tarjeta", "muted-foreground", "card", 4.5],
  ["Texto secundario en zona hundida", "muted-foreground", "muted", 4.5],
  ["Texto secundario sobre realce", "muted-foreground", "sky", 4.5],
  ["Botón principal", "primary-foreground", "primary", 4.5],
  ["Botón principal con cursor", "primary-foreground", "primary-hover", 4.5],
  ["Botón de borrar", "destructive-foreground", "destructive", 4.5],
  [
    "Botón de borrar con cursor",
    "destructive-foreground",
    "destructive-hover",
    4.5,
  ],
  ["Etiqueta de riesgo medio", "tape-foreground", "tape", 4.5],
  ["Texto sobre éxito", "success-foreground", "success", 4.5],
  ["Enlace sobre el fondo", "link", "background", 4.5],
  ["Enlace en tarjeta", "link", "card", 4.5],
  ["Enlace en zona hundida", "link", "muted", 4.5],
  ["Error sobre el fondo", "destructive", "background", 4.5],
  ["Error en tarjeta", "destructive", "card", 4.5],
  ["Error en opción señalada", "destructive", "destructive-soft", 4.5],
  ["Terminado sobre el fondo", "success", "background", 4.5],
  ["Terminado en tarjeta", "success", "card", 4.5],
  ["Aviso", "foreground", "warning-soft", 4.5],
  ["Información", "foreground", "primary-soft", 4.5],
  ["Confirmación", "foreground", "success-soft", 4.5],
  ["Mensaje de error", "foreground", "destructive-soft", 4.5],
  ["Icono de información", "link", "primary-soft", 3],
  ["Icono de confirmación", "success", "success-soft", 3],
  ["Icono de terminado en fila elegida", "success", "muted", 3],
  ["Borde de control en tarjeta", "input", "card", 3],
  ["Borde de control sobre el fondo", "input", "background", 3],
  ["Borde del botón principal", "primary-edge", "card", 3],
  ["Interruptor apagado", "input", "card", 3],
  ["Gancho sobre la pista", "foreground", "muted", 3],
  ["Contorno de foco sobre el fondo", "ring", "background", 3],
  ["Contorno de foco en tarjeta", "ring", "card", 3],
];

describe("tokens de globals.css", () => {
  it("calcula el contraste según WCAG", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it.each(modeNames.flatMap((mode) => pairs.map((p) => [mode, ...p] as const)))(
    "%s: %s (%s sobre %s) llega a %s",
    (mode, _use, front, back, min) => {
      expect(
        contrast(color(front, mode), color(back, mode)),
      ).toBeGreaterThanOrEqual(min);
    },
  );

  it.each(modeNames)(
    "%s: éxito y error no se confunden con la marca",
    (mode) => {
      for (const [a, b] of [
        ["success", "destructive"],
        ["success", "primary"],
        ["success", "tape"],
        ["destructive", "primary"],
        ["destructive", "tape"],
      ] as const) {
        expect(
          distance(color(a, mode), color(b, mode)),
          `${a} y ${b}`,
        ).toBeGreaterThanOrEqual(0.1);
      }
    },
  );

  it("el modo oscuro usa negro y grises neutros", () => {
    expect(color("background", "oscuro")).toBe("#000000");
    for (const token of ["card", "muted", "sky", "border", "input"]) {
      expect(color(token, "oscuro")).toMatch(/^#([0-9a-f]{2})\1\1$/);
    }
  });

  it("cada color tiene valor en ambos modos y existe si Tailwind lo expone", () => {
    const own = Object.keys(root).filter((t) => root[t]?.startsWith("#"));
    expect(Object.keys(dark).sort()).toEqual(own.sort());

    const exposed = [...css.matchAll(/--color-[\w-]+:\s*var\(--([\w-]+)\);/g)];
    expect(exposed.length).toBeGreaterThan(0);
    for (const [, token] of exposed) expect(root).toHaveProperty(token ?? "");
  });
});
