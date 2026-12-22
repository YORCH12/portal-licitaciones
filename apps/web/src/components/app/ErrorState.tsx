// @boundary: server
import { WarningCircle } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { Mascot, type MascotPose } from "./Mascot";

interface ErrorStateProps {
  pose?: MascotPose;
  title: string;
  description: string;
  action?: ReactNode;
}

// Redacción: qué pasó y cómo resolverlo, sin disculpas ni tono emocional.
export function ErrorState({
  pose,
  title,
  description,
  action,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="border-border bg-card grid justify-items-center gap-3 rounded-lg border px-6 py-12 text-center"
    >
      {pose ? (
        <Mascot pose={pose} size="sm" framed />
      ) : (
        <WarningCircle size={24} className="text-destructive" aria-hidden />
      )}
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-muted-foreground max-w-[48ch] text-sm">
        {description}
      </p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
