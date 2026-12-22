// @boundary: client (motivo: la ruta activa depende de usePathname)
// Envoltorio de enlace sobre next/link.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AppLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  children: ReactNode;
  activeClassName?: string | undefined;
  // Activo solo si la ruta coincide por completo, no con sus subrutas.
  exact?: boolean | undefined;
}

// Con esquema (http:, mailto:, tel:), "//host" o solo ancla: enlace nativo.
const NATIVE_HREF = /^([a-z][a-z\d+.-]*:|\/\/|#)/i;

export function AppLink({
  href,
  children,
  activeClassName,
  exact = false,
  className,
  ...rest
}: AppLinkProps) {
  const pathname = usePathname();

  if (NATIVE_HREF.test(href)) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }

  // Un enlace a una sección ("/#planes") nunca se marca como página actual.
  const path = href.split("?")[0] ?? href;
  const active =
    !href.includes("#") &&
    (pathname === path || (!exact && pathname.startsWith(`${path}/`)));

  return (
    <Link
      href={href}
      className={cn(className, active && activeClassName)}
      aria-current={active ? "page" : undefined}
      {...rest}
    >
      {children}
    </Link>
  );
}
