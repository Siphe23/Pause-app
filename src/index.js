import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";
import "./styles/public.css";
import App from "./App";
import { applyTheme } from "./pages/Settings";

// Apply the saved light/dark choice before the first screen appears
try {
  applyTheme(localStorage.getItem("pause-theme") || "system");
} catch {
  applyTheme("system");
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
