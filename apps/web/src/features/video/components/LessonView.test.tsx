import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Course, Lesson } from "@/types/domain";

import { LessonView } from "./LessonView";

vi.mock("next/navigation", () => ({
  usePathname: () => "/app/cursos/bases/t2",
}));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

const course: Course = {
  id: "c1",
  slug: "bases",
  title: "Bases",
  summary: "",
  coverUrl: "/portada.jpg",
  published: true,
  lessonCount: 3,
  totalMinutes: 60,
};

const lessons: Lesson[] = [1, 2, 3].map((order) => ({
  id: `t${order}`,
  courseId: "c1",
  title: `Tema ${order}`,
  order,
  durationMin: 20,
  published: true,
  resourceIds: [],
}));

describe("LessonView", () => {
  it("enlaza la anterior y la siguiente y alterna la lección vista", async () => {
    render(
      <LessonView
        course={course}
        lessons={lessons}
        lesson={lessons[1]!}
        resources={[]}
      />,
    );

    const href = (name: string) =>
      screen.getByRole("link", { name }).getAttribute("href");
    expect(href("Anterior")).toBe("/app/cursos/bases/t1");
    expect(href("Siguiente lección")).toBe("/app/cursos/bases/t3");

    fireEvent.click(screen.getByRole("button", { name: "Marcar como vista" }));

    const button = await screen.findByRole("button", { name: "Vista" });
    expect(button.getAttribute("aria-pressed")).toBe("true");
  });
});
