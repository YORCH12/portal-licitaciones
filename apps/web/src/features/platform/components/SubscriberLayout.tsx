// @boundary: server
import type { ReactNode } from "react";
import { AppLink } from "@/components/app/AppLink";
import { Logo } from "@/components/app/Logo";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { subscriberNav } from "./nav-items";
import { SideNav } from "./SideNav";

const mobileTabs = subscriberNav.slice(0, 4);

export function SubscriberLayout({ children }: { children: ReactNode }) {
  const sideNavItems = subscriberNav.map(({ icon: Icon, ...item }) => ({
    ...item,
    icon: <Icon size={20} aria-hidden />,
  }));

  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-[auto_1fr]">
      <SideNav
        items={sideNavItems}
        homeHref="/app"
        label="Panel del suscriptor"
      />
      <div className="grid grid-rows-[auto_1fr]">
        <header className="border-border flex h-14 items-center justify-between border-b px-4 lg:hidden">
          <Logo href="/app" />
          <div className="flex items-center gap-1">
            <AppLink
              href="/app/cuenta"
              className="text-muted-foreground hover:text-foreground grid h-11 content-center px-2 text-sm"
            >
              Mi cuenta
            </AppLink>
            <ThemeToggle />
          </div>
        </header>
        <main className="pb-20 lg:pb-0">{children}</main>
      </div>
      <nav
        aria-label="Pestañas"
        className="border-border bg-card fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t lg:hidden"
      >
        {mobileTabs.map(({ href, label, icon: Icon, exact }) => (
          <AppLink
            key={href}
            href={href}
            exact={exact}
            className="text-muted-foreground m-1 grid h-14 content-center justify-items-center gap-1 rounded-lg text-xs"
            activeClassName="bg-primary-soft text-foreground font-medium"
          >
            <Icon size={20} aria-hidden />
            {label}
          </AppLink>
        ))}
      </nav>
    </div>
  );
}
