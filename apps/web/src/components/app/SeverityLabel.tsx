// @boundary: server
import { Info, Warning, WarningOctagon } from "@phosphor-icons/react/dist/ssr";
import type { Severity } from "@/types/domain";
import { cn } from "@/lib/utils";

const map = {
  high: {
    label: "Riesgo alto",
    Icon: WarningOctagon,
    cls: "bg-destructive text-destructive-foreground",
  },
  medium: {
    label: "Riesgo medio",
    Icon: Warning,
    cls: "bg-primary text-primary-foreground",
  },
  low: {
    label: "Riesgo bajo",
    Icon: Info,
    cls: "bg-success text-success-foreground",
  },
} as const;

export function SeverityLabel({
  severity,
  className,
}: {
  severity: Severity;
  className?: string;
}) {
  const { label, Icon, cls } = map[severity];
  return (
    <span
      className={cn(
        "inline-grid grid-cols-[auto_auto] items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium",
        cls,
        className,
      )}
    >
      <Icon size={16} weight="bold" aria-hidden />
      {label}
    </span>
  );
}
