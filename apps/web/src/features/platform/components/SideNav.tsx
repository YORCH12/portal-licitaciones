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
        "border-border bg-card sticky top-0 hidden h-[100dvh] grid-rows-[auto_1fr_auto] border-r transition-[width] duration-200 lg:grid",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center px-4",
          collapsed ? "justify-center" : "justify-between",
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
            title={collapsed ? text : undefined}
            className={cn(
              "text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring grid h-11 grid-cols-[20px_1fr] items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none",
              collapsed && "grid-cols-1 justify-items-center",
            )}
            activeClassName="bg-primary-soft text-foreground font-medium hover:bg-primary-soft"
          >
            {icon}
            {!collapsed && <span>{text}</span>}
          </AppLink>
        ))}
      </nav>
      <div
        className={cn(
          "flex p-3",
          collapsed ? "justify-center" : "justify-start",
        )}
      >
        <ThemeToggle />
      </div>
    </aside>
  );
}
