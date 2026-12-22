// @boundary: client (motivo: estado | efectos | animación)
"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FileText } from "@phosphor-icons/react/dist/ssr";
import { SeverityLabel } from "@/components/app/SeverityLabel";
import { cn } from "@/lib/utils";
import { highRiskIndex, readerClauses } from "./bases-reader-data";

const STEP_MS = 400;

export function BasesReader() {
  // El estado final (riesgo alto) ya viene seleccionado desde el servidor.
  const [selected, setSelected] = useState(highRiskIndex);
  const [scanIndex, setScanIndex] = useState<number | null>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Momento orquestado único: un resaltado recorre las cláusulas una vez.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = readerClauses.map((_, i) =>
      window.setTimeout(() => setScanIndex(i), i * STEP_MS),
    );
    timers.push(
      window.setTimeout(
        () => setScanIndex(null),
        readerClauses.length * STEP_MS,
      ),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const choose = (i: number) => {
    setScanIndex(null);
    setSelected(i);
    optionRefs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const last = readerClauses.length - 1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      choose(selected === last ? 0 : selected + 1);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      choose(selected === 0 ? last : selected - 1);
    }
    if (e.key === "Home") {
      e.preventDefault();
      choose(0);
    }
    if (e.key === "End") {
      e.preventDefault();
      choose(last);
    }
  };

  const clause = readerClauses[selected]!;

  return (
    <div className="grid gap-3">
      <div className="border-border bg-card shadow-soft grid overflow-hidden rounded-lg border md:grid-cols-[1.15fr_1fr]">
        <div className="border-border border-b md:border-r md:border-b-0">
          <div className="border-border grid grid-cols-[auto_1fr] items-center gap-2 border-b px-4 py-3">
            <FileText size={20} aria-hidden className="text-muted-foreground" />
            <p id="reader-title" className="text-sm font-medium">
              Bases de licitación (ejemplo)
            </p>
          </div>
          <ul
            role="listbox"
            aria-labelledby="reader-title"
            onKeyDown={onKeyDown}
            className="grid gap-1 p-2"
          >
            {readerClauses.map((c, i) => {
              const isSel = i === selected;
              return (
                <li
                  key={c.id}
                  id={`clause-${c.id}`}
                  ref={(el) => {
                    optionRefs.current[i] = el;
                  }}
                  role="option"
                  aria-selected={isSel}
                  tabIndex={isSel ? 0 : -1}
                  onClick={() => choose(i)}
                  className={cn(
                    "focus-visible:ring-ring cursor-pointer rounded-md border border-transparent px-3 py-2.5 transition-[background-color,border-color] duration-150 focus-visible:ring-2 focus-visible:outline-none",
                    isSel && scanIndex === null && "border-border bg-muted",
                    scanIndex === i && "border-primary bg-primary/15",
                    !isSel && scanIndex !== i && "hover:bg-muted/60",
                  )}
                >
                  <p className="text-sm font-medium">{c.title}</p>
                  <p className="text-muted-foreground mt-0.5 text-sm leading-relaxed">
                    {c.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <div aria-live="polite" className="grid content-start gap-4 p-4 md:p-5">
          <p className="text-muted-foreground text-sm font-medium">Hallazgo</p>
          <SeverityLabel
            severity={clause.severity}
            className="justify-self-start"
          />
          <p className="text-base leading-relaxed">{clause.finding}</p>
          <div className="border-border grid gap-1 border-t pt-4">
            <p className="text-sm font-medium">
              Pregunta sugerida para la junta de aclaraciones
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {clause.question}
            </p>
          </div>
        </div>
      </div>
      <p className="text-muted-foreground text-sm">
        Ejemplo ilustrativo. El analizador real procesa tu PDF.
      </p>
    </div>
  );
}
