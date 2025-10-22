import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function InfoRequestPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-2">Request More Information</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-6">
        Ask us anything about pricing, features, or integration options.
      </p>

      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-4">
          <Input placeholder="Full Name" />
          <Input placeholder="Email" />
          <Textarea placeholder="Your questions..." />
          <Button className="mt-3">Send Inquiry</Button>
        </CardContent>
      </Card>
    </div>
  );
}
