import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  inverse?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, copy, inverse = false, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-5xl", className)}>
      <p className={cn("mb-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue", inverse && "text-brand-neutral")}>{eyebrow}</p>
      <h2 className={cn("max-w-[18ch] font-display text-[clamp(2.25rem,4.6vw,5rem)] font-black leading-[1.02] tracking-[-0.045em] text-brand-blue", inverse && "text-white")}>{title}</h2>
      {copy && <p className={cn("mt-7 max-w-2xl text-lg leading-relaxed text-brand-ink/75 sm:text-xl", inverse && "text-white/65")}>{copy}</p>}
    </div>
  );
}
