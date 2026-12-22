// @boundary: server
import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
      <div className="grid gap-1">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground max-w-[65ch] text-sm">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function PanelContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:px-6">
      {children}
    </div>
  );
}
