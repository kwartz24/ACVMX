// src/pages/PrivacyPolicy.jsx
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">
            Privacy Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>

          <p>
            Welcome to <strong>ACVMX</strong>. This Privacy Policy describes how we collect,
            use, and protect information when you use our website, mobile app, and services.
          </p>

          <h2 className="text-xl font-semibold mt-6">1. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Personal Information:</strong> such as your name, email address, and
              contact information when you sign up or request a demo.
            </li>
            <li>
              <strong>Usage Data:</strong> logs, IP address, browser type, and pages visited.
            </li>
            <li>
              <strong>Device Data:</strong> such as device identifiers, OS type, and
              application version when using our mobile app.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-6">2. How We Use Your Information</h2>
          <p>We use the collected data for the following purposes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide and maintain our services.</li>
            <li>To respond to inquiries, demo requests, and technical issues.</li>
            <li>To improve our platform and customer experience.</li>
            <li>To send service notifications and updates (you can opt out anytime).</li>
          </ul>

          <h2 className="text-xl font-semibold mt-6">3. Data Sharing & Security</h2>
          <p>
            We do not sell your personal data. Information may be shared only with service
            providers (such as hosting or analytics) under confidentiality agreements. We
            implement technical safeguards (encryption, access control, and audits) to
            protect your data.
          </p>

          <h2 className="text-xl font-semibold mt-6">4. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access, update, or delete your personal data.</li>
            <li>Withdraw consent for communication at any time.</li>
            <li>Request a copy of your data for portability.</li>
          </ul>

          <h2 className="text-xl font-semibold mt-6">5. Cookies</h2>
          <p>
            Our website uses cookies to improve functionality and analyze usage patterns.
            You can control cookie settings through your browser.
          </p>

          <h2 className="text-xl font-semibold mt-6">6. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. All updates will be posted
            on this page with a revised “Last updated” date.
          </p>

          <h2 className="text-xl font-semibold mt-6">7. Contact Us</h2>
          <p>
            For questions or privacy-related requests, contact us at:{" "}
            <a
              href="mailto:privacy@acvmx.app"
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              privacy@acvmx.app
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
