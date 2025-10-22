// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Global styles (Tailwind & custom)
import "./assets/styles/globals.css";

// Optional: If you use shadcn/ui, ensure this import path exists.
import "@/components/ui/button";
import "@/components/ui/card";
import "@/components/ui/input";
import "@/components/ui/textarea";
import "@/components/ui/checkbox";
import "@/components/ui/select";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

