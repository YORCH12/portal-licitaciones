import { describe, expect, it } from "vitest";

import type { Course, Lesson } from "@/types/domain";

import { currentCourse, nextLesson } from "./next-lesson";

const item = (id: string, lessonIds: string[]) => ({
  course: { id } as Course,
  lessons: lessonIds.map((l) => ({ id: l }) as Lesson),
});
const items = [item("a", ["a1", "a2"]), item("b", ["b1", "b2"]), item("c", [])];

const pick = (done: string[], last: string | null) =>
  currentCourse(items, done, last)?.course.id;

describe("qué sigue", () => {
  it("propone la primera lección sin ver, aunque haya vistas después", () => {
    expect(nextLesson(items[0]!.lessons, ["a2"])?.id).toBe("a1");
  });

  it("retoma el último curso abierto y, si se terminó, otro empezado", () => {
    expect(pick([], null)).toBe("a");
    expect(pick([], "b1")).toBe("b");
    expect(pick(["a1", "a2"], "a2")).toBe("b");
    expect(pick(["a1", "b1", "b2"], "b2")).toBe("a");
  });

  it("no propone nada cuando todo está visto", () => {
    expect(pick(["a1", "a2", "b1", "b2"], "b2")).toBeUndefined();
  });
});
