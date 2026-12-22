// @boundary: server
import { Progress } from "@/components/ui/progress";

// Flexómetro con su texto: el avance nunca se muestra solo con la barra.
export function TapeProgress({
  label,
  done,
  total,
}: {
  label: string;
  done: number;
  total: number;
}) {
  const text = `${done} de ${total} lecciones`;
  return (
    <Progress
      value={done}
      max={total}
      aria-label={label}
      aria-valuetext={text}
      className="gap-1.5"
    >
      <span className="font-semibold">{label}</span>
      <span className="ml-auto text-sm tabular-nums">{text}</span>
    </Progress>
  );
}
