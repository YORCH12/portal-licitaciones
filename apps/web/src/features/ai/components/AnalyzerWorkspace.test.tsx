import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AnalyzerWorkspace } from "./AnalyzerWorkspace";

vi.mock("next/navigation", () => ({ usePathname: () => "/app/analizador" }));

afterEach(cleanup);

function renderWorkspace(used: number) {
  render(<AnalyzerWorkspace initialJobs={[]} usage={{ used, limit: 30 }} />);
}

function choose(name: string, type: string) {
  fireEvent.change(screen.getByLabelText("Archivo PDF"), {
    target: { files: [new File(["x"], name, { type })] },
  });
}

describe("AnalyzerWorkspace", () => {
  it("rechaza lo que no es PDF y agrega el PDF como simulado", () => {
    renderWorkspace(12);

    choose("notas.txt", "text/plain");
    expect(screen.getByRole("alert").textContent).toBe("Sube un archivo PDF.");

    choose("bases.pdf", "application/pdf");
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("bases.pdf")).toBeTruthy();
    expect(screen.getByText("17")).toBeTruthy();
  });

  it("no agrega archivos al llegar al límite del plan", () => {
    renderWorkspace(30);

    choose("bases.pdf", "application/pdf");

    expect(screen.queryByText("bases.pdf")).toBeNull();
  });
});
