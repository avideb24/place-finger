import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Fingerprint from "./pages/Fingerprint";
import Footer from "./components/Footer";

const App = () => {
  return (
    <Routes>
      {/* Home is intentionally blank for now */}
      <Route path="/" element={null} />
      <Route
        path="/fingerprint"
        element={
          <div className="min-h-screen w-full bg-gradient-to-b from-white to-pink-50 overflow-hidden">
            <Fingerprint />
            <Footer />
          </div>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
