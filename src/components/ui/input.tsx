import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-14 w-full rounded-2xl border bg-white/70 px-4 text-base text-brand-navy shadow-sm outline-none transition placeholder:text-brand-ink/45 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
