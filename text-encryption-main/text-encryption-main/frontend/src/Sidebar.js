// frontend/src/Sidebar.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ onLogout }) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/auth"); // ✅ always go to register/login
  };

  return (
    <>
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h3 className="logo">🔐 SecureApp</h3>
        <ul>
          <li onClick={() => navigate("/home")}>🏠 Home</li>
          <li onClick={() => navigate("/encrypt")}>🔒 Encrypt</li>
          <li onClick={() => navigate("/decrypt")}>🔓 Decrypt</li>
          <li onClick={() => navigate("/graph")}>📊 Graph Analysis</li>
          <li>ℹ️ About Us</li>
          <li onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
