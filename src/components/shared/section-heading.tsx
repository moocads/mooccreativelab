import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  inverse?: boolean;
  align?: "left" | "center";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, inverse = false, align = "left", id, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("type-eyebrow mb-4", inverse && "text-brand-neutral")}>{eyebrow}</p>}
      <h2 id={id} className={cn("type-h2", inverse && "text-white")}>{title}</h2>
      {copy && <p className={cn("type-lead mt-4", inverse && "text-white/90")}>{copy}</p>}
    </div>
  );
}
