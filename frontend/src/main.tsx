import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ModulePlan } from "./ModulePlan";
import "./style.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <header>
      <strong>
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path fill="#3562cc" d="M1 10 16 2l15 8v12l-15 8-15-8Z" />
          <path stroke="white" fill="none" strokeWidth="2" d="m1 10 15 8 15-8M16 18v12" />
          <ellipse cx="16" cy="10" rx="5" ry="2.5" fill="white" />
        </svg>
        StubenPlanning
      </strong>
      <span>Read-only demo</span>
    </header>
    <main>
      <h1>Harbor village</h1>
      <ModulePlan />
    </main>
  </StrictMode>,
);
