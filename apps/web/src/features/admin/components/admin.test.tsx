import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CourseEditor } from "./CourseEditor";
import { NewCourseForm } from "./NewCourseForm";
import { ResourcesManager } from "./ResourcesManager";
import { UsersBrowser } from "./UsersBrowser";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
  useRouter: () => ({ push: vi.fn() }),
}));

afterEach(cleanup);

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("administración simulada", () => {
  it("propone la dirección del curso a partir del título", () => {
    render(<NewCourseForm />);

    type("Título", "Análisis de Bases: guía");

    expect(
      (screen.getByLabelText("Dirección del curso") as HTMLInputElement).value,
    ).toBe("analisis-de-bases-guia");
  });

  it("no deja publicar un curso sin lecciones", () => {
    render(
      <CourseEditor
        course={{
          id: "c9",
          slug: "nuevo",
          title: "Curso nuevo",
          summary: "Un curso todavía sin lecciones.",
          coverUrl: "",
          published: false,
          lessonCount: 0,
          totalMinutes: 0,
        }}
        initialLessons={[]}
      />,
    );

    const toggle = screen.getByRole("switch", { name: "Publicado" });
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("false");
  });

  it("quita un recurso de la pantalla solo tras confirmar", async () => {
    render(
      <ResourcesManager
        courses={[]}
        initialResources={[
          {
            id: "r1",
            title: "Guía",
            kind: "pdf",
            sizeKb: 10,
            createdAt: "2026-08-12T00:00:00Z",
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Eliminar Guía" }));
    fireEvent.click(await screen.findByRole("button", { name: "Eliminar" }));

    expect(await screen.findByText("Aún no hay recursos")).toBeTruthy();
  });

  it("filtra usuarios y permite limpiar los filtros", () => {
    render(
      <UsersBrowser
        users={[
          {
            id: "u1",
            name: "Ana",
            email: "ana@ejemplo.mx",
            role: "subscriber",
            subscriptionStatus: "active",
          },
        ]}
      />,
    );

    type("Buscar por nombre o correo", "zzz");
    expect(screen.queryByText("Ana")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(screen.getByText("Ana")).toBeTruthy();
  });

  it("agrega una lección como borrador tras pedir el video", async () => {
    render(
      <CourseEditor
        course={{
          id: "c9",
          slug: "nuevo",
          title: "Curso nuevo",
          summary: "Un curso todavía sin lecciones.",
          coverUrl: "",
          published: false,
          lessonCount: 0,
          totalMinutes: 0,
        }}
        initialLessons={[]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Nueva lección" }));
    const dialog = within(await screen.findByRole("dialog"));
    fireEvent.change(dialog.getByLabelText("Título"), {
      target: { value: "Primera" },
    });
    type("Duración en minutos", "12");
    fireEvent.click(screen.getByRole("button", { name: "Agregar lección" }));
    expect(await screen.findByText("Elige el archivo de video.")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Video"), {
      target: { files: [new File(["x"], "a.mp4", { type: "video/mp4" })] },
    });
    fireEvent.click(screen.getByRole("button", { name: "Agregar lección" }));
    expect(await screen.findByText("Lecciones (1)")).toBeTruthy();
  });

  it("agrega un recurso solo en pantalla", async () => {
    render(<ResourcesManager courses={[]} initialResources={[]} />);

    fireEvent.click(screen.getByRole("button", { name: "Subir recurso" }));
    await screen.findByRole("dialog");
    fireEvent.click(screen.getByRole("button", { name: "Subir" }));
    expect(screen.getByText("Elige un archivo.")).toBeTruthy();

    type("Título", "Formato nuevo");
    fireEvent.change(screen.getByLabelText("Archivo"), {
      target: { files: [new File(["x"], "a.pdf")] },
    });
    fireEvent.click(screen.getByRole("button", { name: "Subir" }));
    expect(await screen.findByText("Formato nuevo")).toBeTruthy();
  });
});
