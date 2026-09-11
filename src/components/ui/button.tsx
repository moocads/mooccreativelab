import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-brand-blue text-white hover:-translate-y-0.5 hover:bg-brand-blue/85",
        outline: "border border-brand-blue bg-transparent text-brand-blue hover:bg-brand-blue hover:text-white",
        ghost: "text-brand-blue hover:bg-brand-blue/8",
        inverse: "bg-white text-brand-blue hover:-translate-y-0.5 hover:bg-brand-neutral",
        green: "bg-brand-blue text-white hover:-translate-y-0.5 hover:bg-brand-blue/85",
      },
      size: {
        default: "h-13 rounded-[1.125rem] px-6 text-[0.95rem]",
        sm: "h-10 rounded-xl px-4 text-sm",
        lg: "h-15 rounded-[1.25rem] px-7 text-base",
        icon: "size-12 rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
