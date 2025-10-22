import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import DemoRequestPage from "@/pages/DemoRequestPage";
import InfoRequestPage from "@/pages/InfoRequestPage";
import SignUpPage from "@/pages/SignUpPage";
import NotFound from "@/pages/NotFound";
import Features from "@/pages/Features";
import { motion } from "framer-motion";
import {
  Coffee,
  Wrench,
  BarChart4,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";

// ✅ shadcn/ui components
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

// ✅ Local section import
import QRDownloadSection from "@/components/sections/QRDownloadSection";

// ----------------------------------------------
// 🌙 Light / Dark theme hook
// ----------------------------------------------
function useTheme() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}

// ----------------------------------------------
// 🌐 App Shell (Header + Footer)
// ----------------------------------------------
function Shell({ children }) {
  const { theme, toggle } = useTheme();
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-sm font-medium transition ${
      isActive
        ? "bg-emerald-600 text-white shadow"
        : "text-gray-700 dark:text-gray-200 hover:bg-emerald-600/10"
    }`;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-50">
      {/* ---------- HEADER ---------- */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-neutral-200/60 dark:border-neutral-800/60 bg-white/70 dark:bg-neutral-900/50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavBrand />
          <nav className="hidden md:flex gap-2 items-center">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/features" className={navLinkClass}>
              Features
            </NavLink>
            <NavLink to="/demo" className={navLinkClass}>
              Request Demo
            </NavLink>
            <NavLink to="/info" className={navLinkClass}>
              Request Info
            </NavLink>
            <NavLink to="/signup" className={navLinkClass}>
              Sign Up
            </NavLink>
          </nav>
          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* ---------- MAIN ---------- */}
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>

      {/* ---------- FOOTER ---------- */}
      <footer className="mt-16 border-t border-neutral-200/60 dark:border-neutral-800/60">
        <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <NavBrand small />
            <p className="mt-3 text-neutral-600 dark:text-neutral-400">
              End-to-end ticketing & analytics for office coffee machines.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li>
                <NavLink to="/demo" className="hover:underline">
                  Request a Demo
                </NavLink>
              </li>
              <li>
                <NavLink to="/info" className="hover:underline">
                  Request Info
                </NavLink>
              </li>
              <li>
                <NavLink to="/features" className="hover:underline">
                  Features
                </NavLink>
              </li>
              <li>
                <NavLink to="/signup" className="hover:underline">
                  Sign Up
                </NavLink>
              </li>
              <li>
                <NavLink to="/terms" className="hover:underline">
                  Terms of Service
                </NavLink>
              </li>
              <li>
                <NavLink to="/privacy" className="hover:underline">
                  Privacy Policy
                </NavLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Compliance</h4>
            <ul className="space-y-1">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> SOC 2 Ready
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> GDPR Friendly
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavBrand({ small = false }) {
  return (
    <div className="flex items-center gap-2">
      <div className="p-2 rounded-2xl bg-emerald-600 text-white shadow-md">
        <Coffee className="w-5 h-5" />
      </div>
      <div className={`${small ? "text-base" : "text-xl"} font-bold`}>ACVMX</div>
    </div>
  );
}

// ----------------------------------------------
// 🏠 HOME PAGE
// ----------------------------------------------
function Home() {
  const navigate = useNavigate();
  return (
    <div className="space-y-16">
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight </br>"
          >
            Keep the coffee flowing. 
            <span className="block text-emerald-600">
              
              Smart ticketing, remote fixes & analytics in one platform.
            </span>
          </motion.h1>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            ACVMX connects office coffee machine users and technicians with effortless
            issue tracking and powerful insights.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => navigate("/demo")}>
              Request a Demo <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" onClick={() => navigate("/signup")}>
              Sign Up
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="rounded-2xl shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Live Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DemoTicketPreview role="Customer" />
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Why ACVMX</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Wrench className="w-5 h-5" />}
            title="Faster Fixes"
            desc="Smart triage & guided remote steps cut downtime."
          />
          <FeatureCard
            icon={<BarChart4 className="w-5 h-5" />}
            title="Actionable Insights"
            desc="Frequency by site, model & part to optimize maintenance."
          />
          <FeatureCard
            icon={<ShieldCheck className="w-5 h-5" />}
            title="Secure & Scalable"
            desc="Enterprise-ready access control & data compliance."
          />
        </div>
      </section>

      <QRDownloadSection />
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-neutral-600 dark:text-neutral-300">{desc}</p>
      </CardContent>
    </Card>
  );
}

// ----------------------------------------------
// 🧾 DEMO TICKET PREVIEW
// ----------------------------------------------
function DemoTicketPreview({ role }) {
  return (
    <div className="space-y-3 text-sm">
      <input
        className="w-full border rounded-md px-3 py-2 dark:bg-neutral-800"
        placeholder="Machine ID"
      />
      <select className="w-full border rounded-md px-3 py-2 dark:bg-neutral-800">
        <option value="">Select Issue</option>
        <option value="no-power">No Power</option>
        <option value="leak">Leak</option>
        <option value="grinder">Grinder Jam</option>
      </select>
      <textarea
        className="w-full border rounded-md px-3 py-2 dark:bg-neutral-800"
        placeholder={`${role}: Describe the issue or resolution...`}
      />
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" /> Mark urgent
        </label>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-sm">
          Submit
        </button>
      </div>
    </div>
  );
}


// DemoTicketPreview, FormPage, DemoRequestPage, InfoRequestPage, SignUpPage, NotFound — same as before

// ----------------------------------------------
// 🌍 Root Application (Fixed Routes Placement)
// ----------------------------------------------
export default function App() {
  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/demo" element={<DemoRequestPage />} />
          <Route path="/info" element={<InfoRequestPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </HashRouter>
  );
}