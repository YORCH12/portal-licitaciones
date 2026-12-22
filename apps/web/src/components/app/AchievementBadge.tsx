// @boundary: server
import type { Icon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

// Tuerca de los logros: rellena solo cuando ya se obtuvo. Es decorativa; el
// estado se escribe al lado ("Obtenido" o "Pendiente").
export function AchievementBadge({
  icon: Icon,
  earned,
}: {
  icon: Icon;
  earned: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 44"
      className={cn(
        "block h-10 w-9",
        earned ? "text-tape-foreground" : "text-muted-foreground",
      )}
      aria-hidden
    >
      <polygon
        points="20,2 38,12 38,32 20,42 2,32 2,12"
        strokeWidth={1.5}
        className={
          earned ? "fill-tape" : "stroke-input fill-none [stroke-dasharray:3_3]"
        }
      />
      <Icon x={11} y={13} size={18} weight="bold" />
    </svg>
  );
}
