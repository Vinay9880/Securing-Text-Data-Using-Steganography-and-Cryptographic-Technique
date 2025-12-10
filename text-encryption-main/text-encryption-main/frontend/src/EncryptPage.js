import React from "react";
import Sidebar from "./Sidebar";
import EncryptForm from "./EncryptForm";

function EncryptPage() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: "2rem" }}>
        <h2 style={{ color: "rgba(10, 12, 12, 1)", textShadow: "0 0 10px rgba(12, 14, 14, 1)" }}>
        </h2>
        <EncryptForm />
      </div>
    </div>
  );
}

export default EncryptPage;
