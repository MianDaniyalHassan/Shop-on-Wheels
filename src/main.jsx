import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { StoreProvider } from "./store.jsx";
import { ThemeProvider } from "./theme.jsx";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <StoreProvider>
        <App />
      </StoreProvider>
    </ThemeProvider>
  </StrictMode>
);
