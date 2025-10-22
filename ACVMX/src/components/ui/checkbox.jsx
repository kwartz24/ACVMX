// src/components/ui/checkbox.jsx
import React from "react";
import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef(({ className = "", id, ...props }, ref) => (
  <input
    id={id}
    type="checkbox"
    ref={ref}
    className={cn(
      "h-4 w-4 rounded border border-neutral-300 dark:border-neutral-700 text-emerald-600 focus:ring-emerald-600",
      className
    )}
    {...props}
  />
));
Checkbox.displayName = "Checkbox";
