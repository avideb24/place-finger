import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ToolShell from "./components/ToolShell";

// each page loads only when opened, so the first load stays small on phones
const Home = lazy(() => import("./pages/Home"));
const Fingerprint = lazy(() => import("./pages/Fingerprint"));
const Propose = lazy(() => import("./pages/Propose"));
const Salami = lazy(() => import("./pages/Salami"));
const Pronami = lazy(() => import("./pages/Pronami"));
const Gift = lazy(() => import("./pages/Gift"));
const FaceScan = lazy(() => import("./pages/FaceScan"));

const App = () => {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/fingerprint"
          element={
            <ToolShell>
              <Fingerprint />
            </ToolShell>
          }
        />
        <Route path="/propose" element={<Propose />} />
        <Route path="/salami" element={<Salami />} />
        <Route path="/pronami" element={<Pronami />} />
        <Route path="/gift" element={<Gift />} />
        <Route path="/face-scan" element={<FaceScan />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
