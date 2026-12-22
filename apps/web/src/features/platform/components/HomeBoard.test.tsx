import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { listCoursesWithLessons } from "@/features/catalog/mock";

import { markLesson, openLesson, resetDemoProgress } from "../demo-progress";
import { HomeBoard } from "./HomeBoard";

vi.mock("next/navigation", () => ({ usePathname: () => "/app" }));

afterEach(() => {
  cleanup();
  resetDemoProgress();
});

async function renderHome() {
  const items = await listCoursesWithLessons();
  render(<HomeBoard firstName="Mariana" items={items} analysesLeft={3} />);
}

describe("HomeBoard", () => {
  it("dice qué sigue y marca los datos como de ejemplo", async () => {
    await renderHome();

    expect(
      screen
        .getByRole("link", { name: "Retomar lección 3" })
        .getAttribute("href"),
    ).toBe("/app/cursos/lectura-de-bases/l3");
    expect(screen.getByText("Datos de ejemplo")).toBeTruthy();
    expect(screen.getByText("2 de 3 días")).toBeTruthy();
    expect(screen.getByText("3 de 5")).toBeTruthy();
  });

  it("al terminar el curso pasa al siguiente, cumple la meta y se reinicia", async () => {
    await renderHome();
    act(() => {
      openLesson("l5");
      markLesson("l3", true);
      markLesson("l5", true);
    });

    expect(
      screen
        .getByRole("link", { name: "Retomar lección 2" })
        .getAttribute("href"),
    ).toBe("/app/cursos/precios-unitarios/l6");
    expect(screen.getByText("Meta cumplida")).toBeTruthy();
    expect(screen.getAllByText("Obtenido")).toHaveLength(3);
    expect(screen.getByText("Curso terminado")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Reiniciar" }));
    expect(
      screen.getByRole("link", { name: "Retomar lección 3" }),
    ).toBeTruthy();
  });

  it("con todo visto ofrece repasar", async () => {
    await renderHome();
    act(() =>
      ["l3", "l5", "l6", "l7", "l8"].forEach((id) => markLesson(id, true)),
    );

    expect(screen.getByRole("link", { name: "Repasar un curso" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Tu ruta" })).toBeNull();
  });
});
