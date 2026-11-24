import { cn } from "@/lib/utils";
import { Container } from "./container";

const tones = {
  white: "bg-brand-white",
  neutral: "bg-brand-neutral",
  blue: "bg-brand-blue text-white",
} as const;

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: keyof typeof tones;
  containerClassName?: string;
}

/** Vertical rhythm: py-16 (64px) is the largest allowed step. */
export function Section({ tone = "white", className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-16", tones[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
