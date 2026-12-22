// @boundary: server
import type { ReactNode } from "react";

import { Logo } from "@/components/app/Logo";
import { ThemeToggle } from "@/components/app/ThemeToggle";

import { AdminMobileMenu } from "./AdminMobileMenu";
import { adminNav } from "./nav-items";
import { SideNav } from "./SideNav";

export function AdminLayout({ children }: { children: ReactNode }) {
  const sideNavItems = adminNav.map(({ icon: Icon, ...item }) => ({
    ...item,
    icon: <Icon size={20} aria-hidden />,
  }));

  return (
    <div className="grid min-h-[100dvh] grid-cols-[minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)]">
      <SideNav items={sideNavItems} homeHref="/admin" label="Administración" />
      <div className="grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr]">
        <header className="border-border flex h-14 items-center justify-between border-b px-4 lg:hidden">
          <div className="flex items-center gap-2">
            <AdminMobileMenu />
            <Logo href="/admin" />
          </div>
          <ThemeToggle />
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
