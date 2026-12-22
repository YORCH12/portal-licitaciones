import { describe, expect, it } from "vitest";

import {
  contraste,
  contrasteDelPar,
  ids,
  paletas,
  pares,
  type Color,
  type Modo,
} from "./paleta";

const modos: Modo[] = ["claro", "oscuro"];
const casos = ids.flatMap((id) => modos.map((modo) => ({ id, modo })));

// Distancia en OKLab: por debajo de 0.1, dos colores se confunden de un vistazo.
function distancia(a: string, b: string): number {
  const lab = (hex: string) => {
    const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const [x, y] = [lab(a), lab(b)];
  return Math.hypot(...x.map((v, i) => v - (y[i] ?? 0)));
}

describe("paletas de la guía de diseño", () => {
  it("calcula el contraste según WCAG", () => {
    expect(contraste("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contraste("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it.each(casos.flatMap((caso) => pares.map((par) => ({ ...caso, par }))))(
    "$id: $par.uso cumple AA en $modo",
    ({ id, modo, par }) => {
      expect(contrasteDelPar(id, par, modo)).toBeGreaterThanOrEqual(par.minimo);
    },
  );

  it.each(casos)(
    "$id: éxito y error no se confunden con la marca en $modo",
    ({ id, modo }) => {
      const { colores } = paletas[id];
      const parejas: [Color, Color][] = [
        ["exito", "error"],
        ["exito", "principal"],
        ["exito", "cinta"],
        ["error", "principal"],
        ["error", "cinta"],
      ];
      for (const [a, b] of parejas) {
        expect(
          distancia(colores[a][modo], colores[b][modo]),
          `${a} y ${b}`,
        ).toBeGreaterThanOrEqual(0.1);
      }
    },
  );

  it.each(ids)("%s: el modo oscuro usa negro y grises neutros", (id) => {
    const { colores } = paletas[id];
    expect(colores.fondo.oscuro).toBe("#000000");
    for (const c of ["superficie", "hundido", "realce", "linea"] as const) {
      expect(colores[c].oscuro).toMatch(/^#([0-9a-f]{2})\1\1$/);
    }
  });
});
