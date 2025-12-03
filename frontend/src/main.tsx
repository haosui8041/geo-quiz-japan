import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { LoadScript } from "@react-google-maps/api";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    
      <App />
    
  </StrictMode>
);
