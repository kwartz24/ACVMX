// src/components/ui/textarea.jsx
import React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef(({ className = "", ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[100px]",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
