// @boundary: client (motivo: eventos)
"use client";

import { DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";
import type { Resource } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { formatDate, formatSize } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ResourceKindIcon, kindLabel } from "./ResourceKindIcon";

// Tabla en escritorio, tarjetas en móvil.
export function ResourceList({
  items,
  showDate = true,
}: {
  items: Resource[];
  showDate?: boolean;
}) {
  const download = (r: Resource) =>
    toast(`Descarga simulada: ${r.title}`, {
      description: "En producción se usa una URL firmada.",
    });
  return (
    <ul className="divide-border border-border bg-card divide-y rounded-lg border">
      {items.map((r) => (
        <li
          key={r.id}
          className={cn(
            "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4",
            showDate
              ? "md:grid-cols-[auto_minmax(0,1fr)_5rem_5rem_7rem_auto]"
              : "md:grid-cols-[auto_minmax(0,1fr)_4rem_5rem_auto]",
          )}
        >
          <span className="bg-muted text-muted-foreground grid h-10 w-10 place-items-center rounded-md">
            <ResourceKindIcon kind={r.kind} />
          </span>
          <div className="grid min-w-0 gap-0.5">
            <span className="leading-snug font-medium">{r.title}</span>
            <span className="text-muted-foreground text-sm md:hidden">
              {kindLabel[r.kind]} · {formatSize(r.sizeKb)}
            </span>
          </div>
          <span className="text-muted-foreground hidden text-sm md:block">
            {kindLabel[r.kind]}
          </span>
          <span className="text-muted-foreground hidden text-sm tabular-nums md:block">
            {formatSize(r.sizeKb)}
          </span>
          {showDate && (
            <span className="text-muted-foreground hidden text-sm md:block">
              {formatDate(r.createdAt)}
            </span>
          )}
          <Button
            variant="outline"
            size="icon"
            className="h-11 w-11"
            onClick={() => download(r)}
            aria-label={`Descargar ${r.title}`}
          >
            <DownloadSimple className="size-5" aria-hidden />
          </Button>
        </li>
      ))}
    </ul>
  );
}
