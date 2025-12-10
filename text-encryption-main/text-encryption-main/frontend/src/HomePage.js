// frontend/src/HomePage.js
import React from "react";
import Sidebar from "./Sidebar";
import "./HomePage.css";

function HomePage({ username }) {
  return (
    <div className="home-container">
      <Sidebar />

      <div className="main-content">
        <header className="welcome-box">
          <h1 className="welcome-title">
            Welcome {username ? username : "User"} 👋
          </h1>
          <p className="welcome-subtitle">
            Implementation of Securing Text Data Using Steganography & Cryptographic Techniques
          </p>
        </header>

        {/* Info cards */}
        <div className="info-cards">
          <div className="card">
            <h3>Encrypt Your Data</h3>
            <p>
              Protect sensitive text by encrypting it with AES-256 and embedding
              it securely inside images using Bi-LSB steganography.
            </p>
          </div>

          <div className="card">
            <h3>Decrypt with Confidence</h3>
            <p>
              Upload your encoded images and recover the hidden message safely
              with your secret key & passphrase.
            </p>
          </div>

          <div className="card">
            <h3>Why Choose Us?</h3>
            <p>
              Combining cryptography & steganography ensures double-layered
              protection. Your data stays hidden and encrypted at all times.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>SecureApp © {new Date().getFullYear()} | Built for Network Security</p>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
