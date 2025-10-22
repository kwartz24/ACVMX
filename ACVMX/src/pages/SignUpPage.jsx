import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";

export default function SignUpPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-2">Create Your ACVMX Account</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-6">
        Start your free account today — no credit card required.
      </p>

      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-4">
          <Input placeholder="Full Name" />
          <Input placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <div className="flex items-center gap-2 mt-2">
            <Checkbox id="terms" />
            <label htmlFor="terms" className="text-sm">
              I agree to the{" "}
              <NavLink to="/terms" className="underline text-emerald-600">
                Terms
              </NavLink>{" "}
              &{" "}
              <NavLink to="/privacy" className="underline text-emerald-600">
                Privacy Policy
              </NavLink>
            </label>
          </div>
          <Button className="mt-3">Create Account</Button>
        </CardContent>
      </Card>
    </div>
  );
}
