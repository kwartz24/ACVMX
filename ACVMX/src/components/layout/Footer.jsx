import React from "react";
import { NavLink } from "react-router-dom";
import { ShieldCheck, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-900/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
        {/* BRAND INFO */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-xl bg-emerald-600 text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg">ACVMX</h3>
          </div>
          <p className="text-neutral-600 dark:text-neutral-400">
            Smart ticketing and analytics for office coffee machine maintenance.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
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
              <NavLink to="/signup" className="hover:underline">
                Sign Up
              </NavLink>
            </li>
            <li>
              <NavLink to="/features" className="hover:underline">
                Features
              </NavLink>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-1 text-neutral-600 dark:text-neutral-400">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> support@acvmx.app
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> SOC 2 & GDPR Compliant
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-xs py-4 border-t border-neutral-200/60 dark:border-neutral-800/60 text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} ACVMX. All rights reserved.
      </div>
    </footer>
  );
}
