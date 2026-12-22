import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TapeProgress } from "./TapeProgress";

afterEach(cleanup);

const tape = () => document.querySelector("[data-slot=progress-indicator]");

describe("TapeProgress", () => {
  it("dice el avance con texto y como progressbar", () => {
    render(<TapeProgress label="Lectura de bases" done={2} total={4} />);

    const bar = screen.getByRole("progressbar", { name: "Lectura de bases" });
    expect(bar.getAttribute("aria-valuenow")).toBe("2");
    expect(bar.getAttribute("aria-valuemax")).toBe("4");
    expect(bar.getAttribute("aria-valuetext")).toBe("2 de 4 lecciones");
    expect(screen.getByText("2 de 4 lecciones")).toBeTruthy();
    expect((tape() as HTMLElement).style.width).toBe("50%");
  });

  it("sin avance no dibuja la cinta", () => {
    render(<TapeProgress label="Programa de obra" done={0} total={12} />);

    expect(tape()).toBeNull();
  });
});
