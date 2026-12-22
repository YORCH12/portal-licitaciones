import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AdminLayout } from "./AdminLayout";

vi.mock("next/navigation", () => ({ usePathname: () => "/admin/cursos/c1" }));

afterEach(cleanup);

const links = [
  ["Resumen", "/admin"],
  ["Cursos", "/admin/cursos"],
  ["Recursos", "/admin/recursos"],
  ["Usuarios", "/admin/usuarios"],
];

function navLinks(nav: HTMLElement) {
  return within(nav)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);
}

describe("AdminLayout", () => {
  it("muestra la navegación y marca la sección actual", () => {
    render(<AdminLayout>Contenido</AdminLayout>);

    const nav = screen.getByRole("navigation", { name: "Administración" });
    expect(navLinks(nav)).toEqual(links);
    expect(
      within(nav)
        .getByRole("link", { name: "Cursos" })
        .getAttribute("aria-current"),
    ).toBe("page");
    expect(
      within(nav)
        .getByRole("link", { name: "Resumen" })
        .getAttribute("aria-current"),
    ).toBeNull();
  });

  it("abre el menú móvil con las mismas rutas", async () => {
    render(<AdminLayout>Contenido</AdminLayout>);

    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));

    const menu = await screen.findByRole("dialog");
    expect(navLinks(within(menu).getByRole("navigation"))).toEqual(links);
  });
});
