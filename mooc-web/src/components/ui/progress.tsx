"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

function Progress({ className, value, ...props }: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const progressClass = value && value >= 100 ? "translate-x-0" : value && value >= 80 ? "-translate-x-[20%]" : value && value >= 60 ? "-translate-x-[40%]" : value && value >= 40 ? "-translate-x-[60%]" : value && value >= 20 ? "-translate-x-[80%]" : "-translate-x-full";
  return (
    <ProgressPrimitive.Root
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-brand-blue/12", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn("h-full bg-brand-blue transition-transform duration-500 ease-out", progressClass)}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
