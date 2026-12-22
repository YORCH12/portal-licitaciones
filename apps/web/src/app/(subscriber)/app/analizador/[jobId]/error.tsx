"use client";

import { RouteError } from "@/components/app/RouteError";

export default function Error({ reset }: { reset: () => void }) {
  return <RouteError title="No se cargó el resultado" reset={reset} />;
}
