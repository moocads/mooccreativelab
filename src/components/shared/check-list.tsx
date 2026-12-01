import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckList({ items, inverse = false, className }: { items: string[]; inverse?: boolean; className?: string }) {
  return (
    <ul className={cn("grid gap-2", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex gap-2", inverse ? "text-white/90" : "text-brand-text")}>
          <Check size={20} className={cn("mt-0.5 shrink-0", inverse ? "text-brand-neutral" : "text-brand-green")} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
