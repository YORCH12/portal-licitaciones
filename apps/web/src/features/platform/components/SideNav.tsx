// @boundary: client (motivo: estado)
"use client";

import { useState, type ReactNode } from "react";
import { SidebarSimple } from "@phosphor-icons/react/dist/ssr";
import { AppLink } from "@/components/app/AppLink";
import { Logo } from "@/components/app/Logo";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NavItem } from "./nav-items";

// El icono llega ya renderizado: un componente no puede pasar de servidor a cliente.
export type SideNavItem = Omit<NavItem, "icon"> & { icon: ReactNode };

interface SideNavProps {
  items: SideNavItem[];
  homeHref: string;
  label: string;
}

export function SideNav({ items, homeHref, label }: SideNavProps) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside
      className={cn(
        "border-border bg-card sticky top-0 z-30 hidden h-[100dvh] grid-rows-[auto_1fr_auto] border-r transition-[width] duration-200 lg:grid",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center",
          collapsed ? "justify-center" : "justify-between px-4",
        )}
      >
        {!collapsed && <Logo href={homeHref} />}
        <Button
          variant="ghost"
          size="icon"
          // ghost resalta aria-expanded; aquí el fondo solo va en hover.
          className="aria-expanded:hover:bg-muted dark:aria-expanded:hover:bg-muted/50 aria-expanded:bg-transparent"
          aria-label={collapsed ? "Expandir menú" : "Contraer menú"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((c) => !c)}
        >
          <SidebarSimple className="size-5" aria-hidden />
        </Button>
      </div>
      <nav aria-label={label} className="grid content-start gap-1 px-2">
        {items.map(({ href, label: text, icon, exact }) => (
          <AppLink
            key={href}
            href={href}
            exact={exact}
            className={cn(
              "group text-muted-foreground hover:bg-muted hover:text-foreground relative grid h-11 grid-cols-[20px_1fr] items-center gap-3 rounded-lg px-3 text-base transition-colors duration-120",
              // Marca de la opción elegida.
              "before:bg-link before:ease-exit before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:scale-y-0 before:rounded-full before:transition-transform before:duration-240",
              collapsed && "grid-cols-1 justify-items-center",
            )}
            activeClassName="bg-muted text-foreground font-medium before:scale-y-100 [&>svg]:text-link"
          >
            {icon}
            {/* Contraído, el nombre se ve al pasar el cursor o enfocar. */}
            <span
              className={cn(
                collapsed &&
                  "bg-card text-foreground border-input pointer-events-none absolute left-full ml-3 rounded-md border px-2 py-1 text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
              )}
            >
              {text}
            </span>
          </AppLink>
        ))}
      </nav>
      <div
        className={cn(
          "flex py-3",
          collapsed ? "justify-center" : "justify-start px-3",
        )}
      >
        <ThemeToggle />
      </div>
    </aside>
  );
}
