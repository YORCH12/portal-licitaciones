import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { listPlans } from "@/features/subscriptions/mock";

import { FaqAccordion } from "./FaqAccordion";
import { PlanSelector } from "./PlanSelector";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

afterEach(cleanup);

describe("PlanSelector", () => {
  it("cambia de periodo y no enlaza a pantallas que aún no existen", async () => {
    render(<PlanSelector plans={await listPlans()} />);

    expect(screen.getByText("al mes")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Anual" }));
    expect(screen.getByText("al año")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Suscribirme" })).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("FaqAccordion", () => {
  it("no ofrece factura, que aún no existe", () => {
    render(<FaqAccordion />);

    expect(screen.queryByText(/factura/i)).toBeNull();
  });
});
