import React, { useState } from "react";
import { encrypt } from "./api";
import { QRCodeCanvas } from "qrcode.react";

function EncryptForm() {
  const [text, setText] = useState("");
  const [aesKey, setAesKey] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [image, setImage] = useState(null);
  const [ciphertext, setCiphertext] = useState("");
  const [obfKey, setObfKey] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  const handleEncrypt = async (e) => {
    e.preventDefault();
    try {
      if (!text || !aesKey || !passphrase || !image) {
        alert("⚠️ Please enter all fields (text, AES key, passphrase, image)");
        return;
      }

      const res = await encrypt(text, aesKey, passphrase, image);

      if (res.error) {
        alert("❌ " + res.error);
      } else {
        setCiphertext(res.ciphertext);
        setObfKey(res.obfuscated_key);
        setDownloadUrl(`http://localhost:5000${res.download_url}`);
      }
    } catch (err) {
      console.error("Encrypt error:", err);
      alert("Encryption failed: " + err.message);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        border: "2px solid rgba(8, 10, 10, 1)",
        borderRadius: "12px",
        background: "#060707ff",
        color: "rgba(253, 255, 255, 1)",
         maxWidth: "700px",
        margin: "40px auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>🔐 Encrypt</h2>

      <form onSubmit={handleEncrypt}>
        <textarea
          placeholder="Enter text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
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
          placeholder="AES Key (password)"
          value={aesKey}
          onChange={(e) => setAesKey(e.target.value)}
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
          type="submit"
          style={{
            marginTop: "15px",
            padding: "16px 20px",
            border: "none",
            borderRadius: "8px",
            background: "rgba(28, 215, 215, 1)",
            color: "#0a0e0eff",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "18px",
            width: "100%",
          }}
        >
          Encrypt
        </button>
      </form>

      {ciphertext && (
        <div style={{ marginTop: "25px" }}>
          <h4>📝 Ciphertext:</h4>
          <p>{ciphertext}</p>
        </div>
      )}

      {obfKey && (
        <div style={{ marginTop: "25px" }}>
          <h4>🔑 Obfuscated Key:</h4>
          <p>{obfKey}</p>
          <h4>📷 QR Code of Key:</h4>
          <QRCodeCanvas value={obfKey} size={200} includeMargin={true} />
        </div>
      )}

      {downloadUrl && (
        <div style={{ marginTop: "25px" }}>
          <h4>⬇️ Download Encoded Image:</h4>
          <a href={downloadUrl} download style={{ color: "#0ff", fontSize: "18px" }}>
            Download Image
          </a>
        </div>
      )}
    </div>
  );
}

export default EncryptForm;
