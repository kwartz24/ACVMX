// src/pages/TermsOfService.jsx
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">
            Terms of Service
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>

          <p>
            Welcome to <strong>ACVMX</strong>. By accessing or using our web or mobile
            applications, you agree to these Terms of Service. Please read them carefully
            before using our platform.
          </p>

          <h2 className="text-xl font-semibold mt-6">1. Acceptance of Terms</h2>
          <p>
            By registering, logging in, or otherwise using ACVMX, you agree to comply with
            these terms and all applicable laws. If you do not agree, you may not use our
            services.
          </p>

          <h2 className="text-xl font-semibold mt-6">2. Use of the Service</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Use the platform responsibly and only for lawful business purposes.</li>
            <li>
              Do not interfere with other users, access data not intended for you, or
              attempt to breach system security.
            </li>
            <li>
              You are responsible for the accuracy of information submitted through ACVMX.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-6">3. Accounts & Security</h2>
          <p>
            You are responsible for safeguarding your account credentials. Notify ACVMX
            immediately of any unauthorized access. We reserve the right to suspend or
            terminate accounts violating these terms.
          </p>

          <h2 className="text-xl font-semibold mt-6">4. Intellectual Property</h2>
          <p>
            All content, trademarks, and software within ACVMX remain the property of
            ACVMX or its licensors. You may not copy, modify, or distribute any part of
            the platform without written consent.
          </p>

          <h2 className="text-xl font-semibold mt-6">5. Limitation of Liability</h2>
          <p>
            ACVMX is provided “as is.” We are not liable for indirect, incidental, or
            consequential damages arising from your use of the service.
          </p>

          <h2 className="text-xl font-semibold mt-6">6. Termination</h2>
          <p>
            We may suspend or terminate access at any time for violations of these Terms
            or misuse of the service.
          </p>

          <h2 className="text-xl font-semibold mt-6">7. Changes to Terms</h2>
          <p>
            ACVMX reserves the right to modify these Terms at any time. Updated versions
            will be posted on this page with a revised effective date.
          </p>

          <h2 className="text-xl font-semibold mt-6">8. Contact Us</h2>
          <p>
            For questions about these Terms, email us at{" "}
            <a
              href="mailto:legal@acvmx.app"
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              legal@acvmx.app
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
