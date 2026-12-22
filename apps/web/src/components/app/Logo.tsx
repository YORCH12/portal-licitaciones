// @boundary: server
import { brand } from "@/config/brand";
import { AppLink } from "./AppLink";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <AppLink
      href={href}
      exact
      className="inline-grid min-h-11 grid-cols-[auto_auto] items-center gap-2 text-lg font-semibold tracking-tight"
    >
      <span aria-hidden className="bg-primary h-5 w-5 rounded-sm" />
      {brand.name}
    </AppLink>
  );
}
