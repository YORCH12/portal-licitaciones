import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Lesson } from "@/types/domain";

import { LessonRoute } from "./LessonRoute";

vi.mock("next/navigation", () => ({
  usePathname: () => "/app/cursos/bases/l3",
}));

afterEach(cleanup);

const lessons: Lesson[] = [1, 2, 3].map((order) => ({
  id: `l${order}`,
  courseId: "c1",
  title: `Tema ${order}`,
  order,
  durationMin: 20,
  published: true,
  resourceIds: [],
}));

describe("LessonRoute", () => {
  it("deja abrir todas las lecciones y dice cuál está vista y cuál sigue", () => {
    render(
      <LessonRoute
        courseSlug="bases"
        lessons={lessons}
        completedIds={["l1"]}
      />,
    );

    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/app/cursos/bases/l1",
      "/app/cursos/bases/l2",
      "/app/cursos/bases/l3",
    ]);
    expect(links[0]?.textContent).toContain("Vista");
    expect(links[1]?.textContent).toContain("Sigue esta");
    expect(links[2]?.getAttribute("aria-current")).toBe("page");
  });
});
