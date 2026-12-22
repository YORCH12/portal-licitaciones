// @boundary: server
import type { ReactNode } from "react";
import {
  CheckCircle,
  Info,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

const kinds = {
  info: { Icon: Info, background: "bg-primary-soft", color: "text-link" },
  success: {
    Icon: CheckCircle,
    background: "bg-success-soft",
    color: "text-success",
  },
  warning: {
    Icon: WarningCircle,
    background: "bg-warning-soft",
    color: "text-foreground",
  },
  error: {
    Icon: XCircle,
    background: "bg-destructive-soft",
    color: "text-destructive",
  },
} as const;

export function Notice({
  kind,
  title,
  children,
}: {
  kind: keyof typeof kinds;
  title: string;
  children?: ReactNode;
}) {
  const { Icon, background, color } = kinds[kind];
  return (
    <div
      className={cn(
        "text-foreground grid grid-cols-[auto_1fr] items-start gap-3 rounded-lg px-4 py-3",
        background,
      )}
    >
      <Icon size={22} weight="fill" aria-hidden className={color} />
      <div>
        <p className="font-bold">{title}</p>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}
