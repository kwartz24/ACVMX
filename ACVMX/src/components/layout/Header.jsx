import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Apply dark or light theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Close mobile menu when route changes
  useEffect(() => setIsMenuOpen(false), [location]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const navLinkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-emerald-600 text-white"
        : "text-gray-700 dark:text-gray-200 hover:bg-emerald-600/10"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-neutral-900/60 backdrop-blur border-b border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-600 text-white">
            <Coffee className="w-5 h-5" />
          </div>
          <h1 className="font-bold text-lg">ACVMX</h1>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-2">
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

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2">
          {/* Dark/Light toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </Button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-emerald-600/10"
            onClick={() => setIsMenuOpen((p) => !p)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 px-4 py-3 space-y-2">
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
        </div>
      )}
    </header>
  );
}
