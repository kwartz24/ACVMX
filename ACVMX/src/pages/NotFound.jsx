import React from "react";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-5xl font-extrabold mb-2">404</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-6">
        Oops! That page doesn’t exist.
      </p>
      <NavLink to="/">
        <Button>Back Home</Button>
      </NavLink>
    </div>
  );
}
