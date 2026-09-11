import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full resize-y rounded-2xl border bg-white/70 px-4 py-3 text-base text-brand-navy shadow-sm outline-none transition placeholder:text-brand-ink/45 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
