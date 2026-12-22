// @boundary: client (motivo: estado)
"use client";

import { useState } from "react";
import { List } from "@phosphor-icons/react/dist/ssr";

import { AppLink } from "@/components/app/AppLink";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { adminNav } from "./nav-items";

export function AdminMobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Abrir menú"
          >
            <List size={20} aria-hidden />
          </Button>
        }
      />
      <SheetContent
        side="left"
        className="border-border bg-background grid content-start gap-6 border-r"
      >
        <SheetTitle>Administración</SheetTitle>
        <nav aria-label="Administración" className="grid gap-1">
          {adminNav.map(({ href, label, icon: Icon, exact }) => (
            <AppLink
              key={href}
              href={href}
              exact={exact}
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:bg-muted grid h-11 grid-cols-[20px_1fr] items-center gap-3 rounded-md px-3"
              activeClassName="bg-primary-soft text-foreground font-medium"
            >
              <Icon size={20} aria-hidden />
              {label}
            </AppLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
