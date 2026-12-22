// @boundary: server
import type { ReactNode } from "react";
import { Mascot, type MascotPose } from "./Mascot";

interface EmptyStateProps {
  icon?: ReactNode;
  pose?: MascotPose;
  title: string;
  description: string;
  action?: ReactNode;
}

// Redacción: invita a la acción que llena la vista, sin disculpas.
export function EmptyState({
  icon,
  pose,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="border-border bg-card grid justify-items-center gap-3 rounded-lg border border-dashed px-6 py-12 text-center">
      {pose ? (
        <Mascot pose={pose} size="sm" framed />
      ) : (
        icon && <div className="text-muted-foreground">{icon}</div>
      )}
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-muted-foreground max-w-[48ch] text-sm">
        {description}
      </p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
