// @boundary: server
import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { AppLink } from "@/components/app/AppLink";
import { Logo } from "@/components/app/Logo";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { AccessButton } from "@/components/app/AccessButton";
import { PublicMobileMenu } from "./PublicMobileMenu";
import { publicNav } from "./nav-items";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-[100dvh] grid-rows-[auto_1fr_auto]">
      <header className="border-border bg-background border-b">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-4 md:px-6">
          <Logo />
          <nav
            aria-label="Principal"
            className="hidden justify-center gap-6 lg:flex"
          >
            {publicNav.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
          <div className="col-start-3 flex items-center justify-end gap-2">
            <ThemeToggle />
            <AccessButton
              action="signIn"
              variant="outline"
              className="hidden lg:inline-flex"
            />
            <AccessButton
              action="subscribe"
              className="hidden lg:inline-flex"
            />
            <PublicMobileMenu />
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-border border-t">
        <div className="text-muted-foreground mx-auto grid max-w-7xl gap-4 px-4 py-8 text-sm md:grid-cols-[1fr_auto] md:items-center md:px-6">
          <div>
            <Logo />
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-6">
            <AppLink href="/legal/terminos" className="hover:text-foreground">
              Términos
            </AppLink>
            <AppLink href="/legal/privacidad" className="hover:text-foreground">
              Privacidad
            </AppLink>
            <AppLink
              href={`mailto:${brand.contactEmail}`}
              className="hover:text-foreground"
            >
              Contacto
            </AppLink>
            {/* Año fijo para evitar fechas dinámicas en el render. */}
            <span className="font-mono tabular-nums">2026</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
