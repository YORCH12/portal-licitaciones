import { describe, expect, it } from "vitest";

import { contraste, contrasteDelPar, pares, type Modo } from "./paleta";

const modos: Modo[] = ["claro", "oscuro"];

describe("paleta de la guía de diseño", () => {
  it("calcula el contraste según WCAG", () => {
    expect(contraste("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contraste("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });

  it.each(modos.flatMap((modo) => pares.map((par) => ({ modo, par }))))(
    "$par.uso cumple AA en $modo",
    ({ modo, par }) => {
      expect(contrasteDelPar(par, modo)).toBeGreaterThanOrEqual(par.minimo);
    },
  );
});
