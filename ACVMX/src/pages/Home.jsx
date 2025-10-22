import React from "react";
import { motion } from "framer-motion";
import { Coffee, BarChart4, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import QRDownloadSection from "@/components/sections/QRDownloadSection"; // 👈 QR Code download section

export default function Home() {
  return (
    <div className="space-y-20">
      {/* ====================== HERO SECTION ====================== */}
      <section className="grid md:grid-cols-2 gap-8 items-center py-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Simplify Coffee Machine Maintenance
            <span className="block text-emerald-600">
              Track issues, dispatch technicians, and keep every cup perfect.
            </span>
          </motion.h1>

          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            ACVMX connects office customers, technicians, and administrators on
            one smart platform to log, diagnose, and resolve machine issues with
            analytics-driven insights.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => (window.location.href = "#/demo")}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Request a Demo
            </Button>
            <Button
              variant="outline"
              onClick={() => (window.location.href = "#/signup")}
            >
              Sign Up Free
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              2-minute setup
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex justify-center"
        >
          <img
            src="/assets/images/hero-bg.jpg"
            alt="Coffee machine maintenance illustration"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </motion.div>
      </section>

      {/* ====================== FEATURES ====================== */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Why Choose ACVMX
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Wrench className="w-5 h-5" />}
            title="Fast Ticketing"
            desc="Easily report coffee machine issues with photos, videos, and priority tagging."
          />
          <FeatureCard
            icon={<BarChart4 className="w-5 h-5" />}
            title="Smart Analytics"
            desc="See trends by location, model, or part to optimize maintenance schedules."
          />
          <FeatureCard
            icon={<ShieldCheck className="w-5 h-5" />}
            title="Reliable Security"
            desc="SOC 2-ready, GDPR-compliant, and equipped with role-based access control."
          />
        </div>
      </section>

      {/* ====================== HOW IT WORKS ====================== */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coffee className="w-5 h-5" />
              How ACVMX Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-neutral-600 dark:text-neutral-300">
            <p>1️⃣ Customers scan a QR code on the coffee machine to report an issue.</p>
            <p>2️⃣ Technicians review tickets, run remote diagnostics, or schedule a visit.</p>
            <p>3️⃣ Admins analyze trends by location, machine model, and part usage.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md bg-gradient-to-br from-emerald-600 to-teal-600 text-white">
          <CardHeader>
            <CardTitle>Real-Time Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-white/90">
            <p>📊 Frequency of issues per site</p>
            <p>⚙️ Machine type reliability ranking</p>
            <p>🔩 Most replaced parts</p>
          </CardContent>
        </Card>
      </section>

      {/* ====================== QR DOWNLOAD SECTION ====================== */}
      <QRDownloadSection />

      {/* ====================== FAQ ====================== */}
      <section className="max-w-4xl mx-auto text-center mt-12">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6 text-left">
          <FAQItem
            q="Can technicians fix issues remotely?"
            a="Yes — ACVMX supports remote diagnostics for connected machines and guided repair steps for manual ones."
          />
          <FAQItem
            q="Is there an analytics dashboard?"
            a="Absolutely. Admins can visualize trends by part, location, and model to guide purchasing and maintenance."
          />
          <FAQItem
            q="Is my data secure?"
            a="Yes, all data is encrypted in transit and at rest, with strict RBAC controls."
          />
        </div>
      </section>

      {/* ====================== CTA ====================== */}
      <section className="mt-16 rounded-2xl p-8 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-center">
        <h3 className="text-2xl font-bold mb-4">
          Ready to keep your coffee machines running flawlessly?
        </h3>
        <p className="mb-6 text-white/90">
          Get started with ACVMX today — request a live demo or sign up for free.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            onClick={() => (window.location.href = "#/demo")}
            className="bg-white text-emerald-700 hover:bg-white/90"
          >
            Request Demo
          </Button>
          <Button
            variant="outline"
            onClick={() => (window.location.href = "#/signup")}
            className="border-white text-white hover:bg-white/10"
          >
            Sign Up
          </Button>
        </div>
      </section>
    </div>
  );
}

/* --------------------------- HELPER COMPONENTS --------------------------- */

function FeatureCard({ icon, title, desc }) {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">{icon}{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-neutral-600 dark:text-neutral-300">{desc}</p>
      </CardContent>
    </Card>
  );
}

function FAQItem({ q, a }) {
  return (
    <details className="group rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
      <summary className="cursor-pointer font-medium text-lg">
        {q}
      </summary>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">{a}</p>
    </details>
  );
}
