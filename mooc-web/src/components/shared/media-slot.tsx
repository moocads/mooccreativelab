import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type MediaSlotProps = {
  /** Final image path under /public (or a Strapi URL). Leave empty to show a sized placeholder. */
  src?: string;
  /** Intrinsic export size of the final image, in px. Drives the aspect ratio. */
  width: number;
  height: number;
  alt: string;
  /** Shown on the placeholder so the right image can be produced later. */
  label: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Image slot with a fixed aspect ratio. Without `src` it renders a labelled placeholder
 * ("1200 × 900 · label") so images can be produced at the right size and dropped in later.
 */
export function MediaSlot({ src, width, height, alt, label, priority, sizes = "(min-width: 1024px) 50vw, 100vw", className }: MediaSlotProps) {
  const ratio = { aspectRatio: `${width} / ${height}` };
  if (src) {
    return (
      <div style={ratio} className={cn("relative overflow-hidden rounded-2xl bg-brand-neutral", className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      style={ratio}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand-blue/30 bg-brand-neutral/60 p-4 text-center text-brand-blue",
        className,
      )}
    >
      <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
      <span aria-hidden="true" className="text-sm font-bold">{width} × {height}</span>
      <span aria-hidden="true" className="max-w-xs text-xs text-brand-text">{label}</span>
    </div>
  );
}
