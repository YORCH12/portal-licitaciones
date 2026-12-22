import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppLink } from "./AppLink";

vi.mock("next/navigation", () => ({ usePathname: () => "/app/cursos/bases" }));

afterEach(cleanup);

function renderLink(href: string, exact?: boolean) {
  render(
    <AppLink href={href} exact={exact} activeClassName="activo">
      Enlace
    </AppLink>,
  );
  return screen.getByRole("link");
}

describe("AppLink", () => {
  it.each([
    ["/app/cursos/bases", true],
    ["/app/cursos", false],
  ])("marca %s como página actual (exact: %s)", (href, exact) => {
    const link = renderLink(href, exact);

    expect(link.getAttribute("aria-current")).toBe("page");
    expect(link.classList.contains("activo")).toBe(true);
  });

  it.each([
    ["/app", true],
    ["/app/curs", false],
    ["/", false],
    ["/app/cursos#temario", false],
    ["mailto:contacto@cuantia.example", false],
  ])("no marca %s (exact: %s)", (href, exact) => {
    const link = renderLink(href, exact);

    expect(link.getAttribute("href")).toBe(href);
    expect(link.getAttribute("aria-current")).toBeNull();
    expect(link.classList.contains("activo")).toBe(false);
  });
});
