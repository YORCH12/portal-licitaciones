// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";

import { EmptyState } from "@/components/app/EmptyState";
import { kindLabel } from "@/components/app/ResourceKindIcon";
import { ResourceList } from "@/components/app/ResourceList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Resource, ResourceKind } from "@/types/domain";

type Filter = ResourceKind | "all";

const kinds: ResourceKind[] = ["pdf", "xlsx", "bases"];

export function LibraryBrowser({ resources }: { resources: Resource[] }) {
  const [kind, setKind] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const items = resources.filter(
    (r) =>
      (kind === "all" || r.kind === kind) &&
      r.title.toLowerCase().includes(term),
  );

  return (
    <>
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-2">
          <Label htmlFor="q">Buscar un archivo</Label>
          <div className="relative">
            <MagnifyingGlass
              size={18}
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              aria-hidden
            />
            <Input
              id="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <ToggleGroup<Filter>
          value={[kind]}
          // Volver a pulsar el filtro activo no lo desmarca.
          onValueChange={(value) => value[0] && setKind(value[0])}
          aria-label="Tipo de archivo"
          className="justify-start"
        >
          <ToggleGroupItem value="all" className="px-4">
            Todos
          </ToggleGroupItem>
          {kinds.map((k) => (
            <ToggleGroupItem key={k} value={k} className="px-4">
              {kindLabel[k]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      {items.length ? (
        <ResourceList items={items} />
      ) : (
        <EmptyState
          pose="think"
          title="No hay archivos con ese nombre"
          description="Prueba con otra palabra o quita el filtro de tipo."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setKind("all");
              }}
            >
              Limpiar filtros
            </Button>
          }
        />
      )}
    </>
  );
}
