import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "./api";
import "./AuthPage.css";

function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && password !== confirm) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      if (isLogin) {
        const res = await loginUser(email, password);
        if (res.error) {
          alert(res.error);
        } else {
          alert(res.message || "✅ Login successful!");
          if (onLogin) onLogin(res.username);
          setEmail("");
          setPassword("");
          navigate("/home");
        }
      } else {
        const res = await registerUser(username, email, password, confirm);
        if (res.error) {
          alert(res.error);
        } else {
          alert(res.message || "✅ Registered successfully!");
          setIsLogin(true);
          setUsername("");
          setEmail("");
          setPassword("");
          setConfirm("");
        }
      }
    } catch (err) {
      alert(err.response?.data?.error || "⚠️ Something went wrong!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? "Login" : "Register"}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="auth-input"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="auth-input"
          />
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="auth-input"
            />
          )}
          <button type="submit" className="auth-btn">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>
        <p onClick={() => setIsLogin(!isLogin)} className="toggle-text">
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
