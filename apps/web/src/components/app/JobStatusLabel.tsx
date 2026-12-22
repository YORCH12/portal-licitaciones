// @boundary: server
import {
  CheckCircle,
  CircleNotch,
  Clock,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import type { JobStatus } from "@/types/domain";

const map = {
  queued: { label: "En cola", Icon: Clock, cls: "text-muted-foreground" },
  processing: {
    label: "Analizando",
    Icon: CircleNotch,
    cls: "text-foreground",
  },
  done: { label: "Listo", Icon: CheckCircle, cls: "text-success" },
  failed: { label: "Falló", Icon: XCircle, cls: "text-destructive" },
} as const;

export function JobStatusLabel({ status }: { status: JobStatus }) {
  const { label, Icon, cls } = map[status];
  return (
    <span
      className={`inline-grid grid-cols-[auto_auto] items-center gap-1.5 text-sm font-medium ${cls}`}
    >
      <Icon
        size={16}
        weight="bold"
        aria-hidden
        className={
          status === "processing" ? "motion-safe:animate-spin" : undefined
        }
      />
      {label}
    </span>
  );
}
