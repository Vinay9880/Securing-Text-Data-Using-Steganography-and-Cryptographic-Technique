// frontend/src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./AuthPage";
import HomePage from "./HomePage";
import EncryptPage from "./EncryptPage";
import DecryptPage from "./DecryptPage";
import GraphPage from "./GraphPage";   // ✅ new import
import Sidebar from "./Sidebar";


function App() {
  const [username, setUsername] = useState(null);

  const handleLogout = () => {
    setUsername(null); // clear login state
  };

  return (
    <Router>
      {username && <Sidebar onLogout={handleLogout} />}

      <Routes>
        {/* Auth page is always at /auth */}
        <Route path="/auth" element={<AuthPage onLogin={(u) => setUsername(u)} />} />

        {/* Default route: if logged in → home, else → auth */}
        <Route
          path="/"
          element={
            username ? <Navigate to="/home" replace /> : <Navigate to="/auth" replace />
          }
        />

        {/* Protected pages */}
        <Route
          path="/home"
          element={username ? <HomePage username={username} /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="/encrypt"
          element={username ? <EncryptPage /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="/decrypt"
          element={username ? <DecryptPage /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="/graph"
          element={username ? <GraphPage /> : <Navigate to="/auth" replace />}
        />

        {/* Catch-all → auth */}
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
