"use client";

import { RouteError } from "@/components/app/RouteError";

export default function Error({ reset }: { reset: () => void }) {
  return <RouteError title="No se cargaron los recursos" reset={reset} />;
}
