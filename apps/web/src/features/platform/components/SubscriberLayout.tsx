// @boundary: server
import type { ReactNode } from "react";
import { AppLink } from "@/components/app/AppLink";
import { Logo } from "@/components/app/Logo";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { cn } from "@/lib/utils";
import { subscriberNav } from "./nav-items";
import { SideNav } from "./SideNav";

// En móvil caben cuatro pestañas con texto; la cuenta va en el encabezado.
const mobileTabs = subscriberNav.slice(0, 4);
const account = subscriberNav[4]!;

export function SubscriberLayout({ children }: { children: ReactNode }) {
  const sideNavItems = subscriberNav.map(({ icon: Icon, ...item }) => ({
    ...item,
    icon: <Icon size={20} aria-hidden />,
  }));

  return (
    <div className="grid min-h-[100dvh] grid-cols-[minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)]">
      <a
        href="#contenido"
        className="bg-card text-foreground border-input sr-only rounded-lg border font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <SideNav
        items={sideNavItems}
        homeHref="/app"
        label="Panel del suscriptor"
      />
      <div className="grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr]">
        <header className="border-border flex h-14 items-center justify-between border-b px-4 lg:hidden">
          <Logo href="/app" />
          <div className="flex items-center gap-1">
            <AppLink
              href={account.href}
              aria-label={account.label}
              className="text-muted-foreground hover:bg-muted hover:text-foreground grid size-11 place-items-center rounded-lg transition-colors duration-120"
              activeClassName="bg-muted text-foreground [&>svg]:text-link"
            >
              <account.icon size={20} aria-hidden />
            </AppLink>
            <ThemeToggle />
          </div>
        </header>
        <main id="contenido" tabIndex={-1} className="pb-20 lg:pb-0">
          {children}
        </main>
      </div>
      <nav
        aria-label="Pestañas"
        data-tab-bar
        className="border-border bg-card fixed inset-x-0 bottom-0 z-40 border-t lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-4">
          {mobileTabs.map(({ href, label, icon: Icon, exact }) => (
            <AppLink
              key={href}
              href={href}
              exact={exact}
              className={cn(
                "text-muted-foreground hover:text-foreground relative m-1 grid h-14 content-center justify-items-center gap-1 rounded-lg text-sm transition-colors duration-120",
                // Marca de la pestaña elegida.
                "before:bg-link before:ease-exit before:absolute before:inset-x-6 before:top-0 before:h-0.5 before:scale-x-0 before:rounded-full before:transition-transform before:duration-240",
              )}
              activeClassName="bg-muted text-foreground font-medium before:scale-x-100 [&>svg]:text-link"
            >
              <Icon size={20} aria-hidden />
              {label}
            </AppLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
