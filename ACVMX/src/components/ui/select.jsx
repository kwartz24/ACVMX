// src/components/ui/select.jsx
import React from "react";
import { cn } from "@/lib/utils";

export function Select({ children, className = "", ...props }) {
  return (
    <select
      className={cn(
        "w-full h-10 rounded-md border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-emerald-600",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}

export function SelectTrigger({ children }) {
  return <>{children}</>;
}
export function SelectValue({ placeholder }) {
  return <option disabled>{placeholder}</option>;
}
export function SelectContent({ children }) {
  return <>{children}</>;
}
