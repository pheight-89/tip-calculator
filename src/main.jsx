import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import TippingCalculator from "./TippingCalculator";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TippingCalculator className="bg-neutral-grey-200 font-main" />
  </StrictMode>
);
