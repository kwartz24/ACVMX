// src/pages/Features.jsx
import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Wrench, BarChart4, ShieldCheck, Cpu, Clock, LineChart } from "lucide-react";

const features = [
  {
    icon: <Wrench className="w-6 h-6 text-emerald-600" />,
    title: "Smart Ticketing",
    desc: "Easily log and categorize machine issues with photos, videos, and priority tags.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-emerald-600" />,
    title: "Remote Diagnostics",
    desc: "Technicians can view live machine data and apply fixes remotely when possible.",
  },
  {
    icon: <BarChart4 className="w-6 h-6 text-emerald-600" />,
    title: "Analytics Dashboard",
    desc: "Gain insights on issue frequency, part performance, and technician response time.",
  },
  {
    icon: <Clock className="w-6 h-6 text-emerald-600" />,
    title: "Real-Time Notifications",
    desc: "Stay informed with SMS, email, and in-app alerts when tickets are updated.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    title: "Security & Compliance",
    desc: "All data is encrypted and stored according to GDPR and SOC2 best practices.",
  },
  {
    icon: <LineChart className="w-6 h-6 text-emerald-600" />,
    title: "Predictive Maintenance",
    desc: "Detect recurring faults early and prevent downtime with intelligent analytics.",
  },
];

export default function Features() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <section className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          Powerful Features Built for Coffee Service Teams
        </motion.h1>
        <p className="text-neutral-600 dark:text-neutral-300 text-lg max-w-2xl mx-auto">
          ACVMX streamlines every step — from issue reporting to predictive analytics — so
          your teams can keep the coffee flowing.
        </p>
      </section>

      <section className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="rounded-2xl h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  {f.icon}
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-600 dark:text-neutral-300">{f.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="text-center mt-12">
        <h2 className="text-2xl font-bold mb-2">See it in Action</h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-4">
          Request a demo to explore how ACVMX can optimize your service operations.
        </p>
        <a
          href="#/demo"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          Request a Demo
        </a>
      </section>
    </div>
  );
}
