import React, { useState } from "react";
import { decrypt } from "./api";

function DecryptForm() {
  const [obfuscatedKey, setObfuscatedKey] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleDecrypt = async () => {
    try {
      if (!obfuscatedKey || !passphrase || !image) {
        alert("⚠️ Please provide obfuscated key, passphrase, and image");
        return;
      }

      const res = await decrypt(obfuscatedKey, passphrase, image);

      if (res.error) {
        alert("❌ " + res.error);
      } else {
        setMessage(res.message);
      }
    } catch (err) {
      console.error("Decrypt error:", err);
      alert("❌ Decrypt failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        border: "2px solid #00f2ff",
        borderRadius: "12px",
        background: "#0a0a0a",
        color: "#f3f3f3ff",
        maxWidth: "700px",
        margin: "40px auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>🔓 Decrypt</h2>

      <input
        type="text"
        placeholder="Obfuscated Key"
        value={obfuscatedKey}
        onChange={(e) => setObfuscatedKey(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "15px",
          padding: "14px",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      />
      <input
        type="text"
        placeholder="Passphrase"
        value={passphrase}
        onChange={(e) => setPassphrase(e.target.value)}
        style={{
          width: "100%",
          marginBottom: "15px",
          padding: "14px",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        style={{ marginBottom: "15px", fontSize: "16px" }}
      />
      <button
        onClick={handleDecrypt}
        style={{
          width: "100%",
          padding: "16px",
          background: "#00f2ff",
          color: "#0a0a0a",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        Decrypt
      </button>

      {message && (
        <div style={{ marginTop: "25px", textAlign: "center" }}>
          <h4>✅ Decrypted Message:</h4>
          <p style={{ fontSize: "18px", color: "#0affd2" }}>{message}</p>
        </div>
      )}
    </div>
  );
}

export default DecryptForm;
