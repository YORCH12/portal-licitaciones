import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input bg-card placeholder:text-muted-foreground disabled:bg-muted disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-destructive flex min-h-16 w-full rounded-lg border px-3 py-2 text-base transition-colors disabled:cursor-not-allowed disabled:border-transparent aria-invalid:ring-1",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
