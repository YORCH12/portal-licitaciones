// @boundary: server
import { CircleDashed, CheckCircle } from "@phosphor-icons/react/dist/ssr";

export function PublishLabel({ published }: { published: boolean }) {
  const Icon = published ? CheckCircle : CircleDashed;
  return (
    <span
      className={`inline-flex items-center gap-1 text-sm ${published ? "text-success" : "text-muted-foreground"}`}
    >
      <Icon size={16} weight={published ? "fill" : "regular"} aria-hidden />
      {published ? "Publicado" : "Borrador"}
    </span>
  );
}
