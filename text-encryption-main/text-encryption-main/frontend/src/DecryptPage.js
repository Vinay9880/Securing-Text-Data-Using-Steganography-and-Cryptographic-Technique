// frontend/src/DecryptPage.js
import React from "react";
import Sidebar from "./Sidebar";
  // ✅ make sure file is Sidebar.js (capital S)
import DecryptForm from "./DecryptForm";

function DecryptPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: "2rem" }}>
        <h2 style={{ color: "#0ff", textShadow: "0 0 10px #0ff" }}>
        </h2>
        <DecryptForm />
      </div>
    </div>
  );
}

export default DecryptPage;
