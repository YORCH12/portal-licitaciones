// @boundary: client (motivo: estado | eventos)
"use client";

import { useState } from "react";
import { MagnifyingGlass, Users } from "@phosphor-icons/react/dist/ssr";

import { EmptyState } from "@/components/app/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { SubscriptionStatus } from "@/types/domain";

import type { AdminUser } from "../mock";

type Filter = SubscriptionStatus | "all";

const statusLabel: Record<
  SubscriptionStatus,
  { label: string; className: string }
> = {
  active: { label: "Activa", className: "text-success" },
  past_due: { label: "Pago pendiente", className: "text-destructive" },
  canceled: { label: "Cancelada", className: "text-muted-foreground" },
  none: { label: "Sin suscripción", className: "text-muted-foreground" },
};

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "active", label: "Activas" },
  { value: "past_due", label: "Pendientes" },
  { value: "canceled", label: "Canceladas" },
];

const columns = "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_8rem_8rem] md:gap-4";

export function UsersBrowser({ users }: { users: AdminUser[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const items = users.filter(
    (u) =>
      (filter === "all" || u.subscriptionStatus === filter) &&
      (u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term)),
  );

  return (
    <>
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-2">
          <Label htmlFor="user-query">Buscar por nombre o correo</Label>
          <div className="relative">
            <MagnifyingGlass
              size={18}
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              aria-hidden
            />
            <Input
              id="user-query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <ToggleGroup<Filter>
          value={[filter]}
          // Volver a pulsar el filtro activo no lo desmarca.
          onValueChange={(value) => value[0] && setFilter(value[0])}
          aria-label="Estado de suscripción"
          className="flex-wrap justify-start"
        >
          {filters.map((f) => (
            <ToggleGroupItem key={f.value} value={f.value} className="px-4">
              {f.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      {items.length === 0 ? (
        <EmptyState
          icon={<Users size={28} aria-hidden />}
          title="Sin resultados"
          description="Ningún usuario coincide con tu búsqueda o filtro."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              Limpiar filtros
            </Button>
          }
        />
      ) : (
        <ul className="divide-border border-border bg-card divide-y rounded-lg border">
          <li
            className={`text-muted-foreground hidden px-4 py-2 text-xs font-medium md:grid ${columns}`}
            aria-hidden
          >
            <span>Nombre</span>
            <span>Correo</span>
            <span>Rol</span>
            <span>Suscripción</span>
          </li>
          {items.map((u) => {
            const status = statusLabel[u.subscriptionStatus];
            return (
              <li
                key={u.id}
                className={`grid grid-cols-[minmax(0,1fr)] gap-1 p-4 md:items-center ${columns}`}
              >
                <span className="truncate font-medium">{u.name}</span>
                <span className="text-muted-foreground truncate text-sm">
                  {u.email}
                </span>
                <span className="text-sm">
                  {u.role === "admin" ? "Administrador" : "Suscriptor"}
                </span>
                <span className={`text-sm font-medium ${status.className}`}>
                  {status.label}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
