import * as React from "react";

import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-24 w-full rounded-xl border border-card-border bg-card-bg px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted outline-none transition-all duration-200 resize-none focus:border-primary focus:ring-2 focus:ring-primary/10 hover:border-slate-300",
      className,
    )}
    {...props}
  />
));

Textarea.displayName = "Textarea";
