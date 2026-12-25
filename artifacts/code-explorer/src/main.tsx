import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { applyDocumentLanguage, readStoredLanguage } from "./lib/i18n";
import { applyTheme, readStoredTheme } from "./components/Layout";

// Apply the saved theme and language before first paint to avoid a flash.
applyTheme(readStoredTheme());
applyDocumentLanguage(readStoredLanguage());

createRoot(document.getElementById("root")!).render(<App />);
