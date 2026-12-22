import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SubscriberLayout } from "./SubscriberLayout";

vi.mock("next/navigation", () => ({ usePathname: () => "/app" }));

afterEach(cleanup);

function navLinks(name: string) {
  const nav = screen.getByRole("navigation", { name });
  return within(nav)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);
}

describe("SubscriberLayout", () => {
  it("muestra la navegación de escritorio y las pestañas móviles", () => {
    render(<SubscriberLayout>Contenido</SubscriberLayout>);

    const links = [
      ["Inicio", "/app"],
      ["Mis cursos", "/app/cursos"],
      ["Descargas", "/app/biblioteca"],
      ["Analizador", "/app/analizador"],
      ["Mi cuenta", "/app/cuenta"],
    ];
    expect(navLinks("Panel del suscriptor")).toEqual(links);
    expect(navLinks("Pestañas")).toEqual(links.slice(0, 4));
    expect(screen.getByRole("main").textContent).toBe("Contenido");
  });

  it("contrae el menú lateral sin perder el nombre de los enlaces", () => {
    render(<SubscriberLayout>Contenido</SubscriberLayout>);

    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));

    const nav = screen.getByRole("navigation", {
      name: "Panel del suscriptor",
    });
    expect(within(nav).getByRole("link", { name: "Mis cursos" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Expandir menú" })).toBeTruthy();
  });

  it("marca la ruta actual y da acceso a la cuenta y al contenido", () => {
    render(<SubscriberLayout>Contenido</SubscriberLayout>);

    for (const name of ["Panel del suscriptor", "Pestañas"]) {
      const nav = screen.getByRole("navigation", { name });
      const home = within(nav).getByRole("link", { name: "Inicio" });
      expect(home.getAttribute("aria-current")).toBe("page");
    }
    const header = screen.getByRole("banner");
    expect(
      within(header)
        .getByRole("link", { name: "Mi cuenta" })
        .getAttribute("href"),
    ).toBe("/app/cuenta");
    const skip = screen.getByRole("link", { name: "Saltar al contenido" });
    expect(skip.getAttribute("href")).toBe("#contenido");
    expect(screen.getByRole("main").id).toBe("contenido");
  });
});
