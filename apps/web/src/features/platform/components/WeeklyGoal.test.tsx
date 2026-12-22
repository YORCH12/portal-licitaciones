import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WeeklyGoal } from "./WeeklyGoal";

afterEach(cleanup);

describe("WeeklyGoal", () => {
  it("muestra los días hechos y permite cambiar la meta", () => {
    const onGoalChange = vi.fn();
    render(
      <WeeklyGoal studiedDays={[0, 1]} goal={3} onGoalChange={onGoalChange} />,
    );

    expect(screen.getByRole("status").textContent).toBe("2 de 3 días");
    fireEvent.click(screen.getByRole("radio", { name: "5 días" }));
    expect(onGoalChange).toHaveBeenCalledWith(5);
  });

  it("avisa cuando la meta se cumple", () => {
    render(<WeeklyGoal studiedDays={[0, 1]} goal={2} onGoalChange={vi.fn()} />);

    expect(screen.getByRole("status").textContent).toBe("Meta cumplida");
  });
});
