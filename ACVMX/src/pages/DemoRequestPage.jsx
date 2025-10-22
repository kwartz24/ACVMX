import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import HumanCheck from "@/components/HumanCheck";

export default function DemoRequestPage() {
  const [isHuman, setIsHuman] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isHuman) {
      alert("Please confirm you are human before submitting.");
      return;
    }
    // Proceed with form logic (send to API, etc.)
    alert("Demo request submitted!");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-2">Request a Live Demo</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-6">
        Tell us a bit about your team. We'll reach out to schedule a walkthrough of ACVMX.
      </p>

      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-4">
          <Input placeholder="Full Name" />
          <Input placeholder="Email" />
          <Input placeholder="Company" />
          <Textarea placeholder="Any specific details or requests?" />
          <HumanCheck onVerify={setIsHuman} />
          <Button type="submit" className="mt-3 w-full">
            Submit Request
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
