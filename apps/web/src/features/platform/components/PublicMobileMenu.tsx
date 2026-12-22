// @boundary: client (motivo: estado)
"use client";

import { useState } from "react";
import { List } from "@phosphor-icons/react/dist/ssr";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { AccessButton } from "@/components/app/AccessButton";
import { AppLink } from "@/components/app/AppLink";
import { publicNav } from "./nav-items";

export function PublicMobileMenu() {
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
            <List size={20} />
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="border-border bg-background grid content-start gap-6 border-l"
      >
        <SheetTitle>Menú</SheetTitle>
        <nav aria-label="Principal" className="grid gap-1">
          {publicNav.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="hover:bg-muted rounded-md px-3 py-3 text-base"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>
        <div className="grid gap-2">
          <AccessButton action="signIn" variant="outline" />
          <AccessButton action="subscribe" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
