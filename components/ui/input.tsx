import * as React from "react";

import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-xl border border-card-border bg-card-bg px-4 py-2 text-sm text-foreground placeholder:text-foreground-muted outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/10 hover:border-slate-300",
      className,
    )}
    {...props}
  />
));

Input.displayName = "Input";
