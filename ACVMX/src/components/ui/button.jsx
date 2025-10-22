// src/components/ui/button.jsx
import React from "react";
import { cn } from "@/lib/utils";

export const Button = React.forwardRef(
  ({ className = "", variant = "default", size = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 transition-colors disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      default: "bg-emerald-600 text-white hover:bg-emerald-700",
      outline: "border border-emerald-600 text-emerald-700 hover:bg-emerald-50",
      ghost: "text-emerald-700 hover:bg-emerald-100",
    };
    const sizes = {
      default: "px-4 py-2 text-sm",
      sm: "px-3 py-1 text-sm",
      lg: "px-6 py-3 text-base",
      icon: "p-2",
    };
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
