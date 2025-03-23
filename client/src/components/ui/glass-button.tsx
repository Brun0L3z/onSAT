import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
  "glass-button inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 backdrop-blur-sm relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary/80 text-white shadow-lg hover:shadow-xl hover:bg-primary/90 border border-primary/30",
        outline: "bg-white/10 border border-white/40 text-white shadow-lg hover:shadow-xl hover:bg-white/20",
        secondary: "bg-white/80 text-primary shadow-lg hover:shadow-xl hover:bg-white/90 border border-white/30",
        ghost: "bg-transparent border border-white/40 text-white hover:bg-white/10",
        navy: "bg-navy-800/80 text-blue-400 shadow-lg hover:shadow-xl hover:bg-navy-800/90 border border-blue-400/30",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3 py-1 text-xs",
        lg: "h-12 px-8 py-3 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  asChild?: boolean;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(glassButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {/* Optional highlight effect at the top of button */}
        <span className="absolute inset-x-0 top-0 h-px bg-white/30"></span>
        
        {/* Content */}
        {props.children}
      </button>
    );
  }
);
GlassButton.displayName = "GlassButton";

export { GlassButton, glassButtonVariants };
