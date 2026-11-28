import React, { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Questionnaire from "./pages/Questionnaire";
import Matches from "./pages/Matches";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const titles = { "/": "Find your people", "/login": "Welcome back", "/register": "Join your campus circle", "/forgot-password": "Reset your password", "/profile": "My profile", "/questionnaire": "My preferences", "/matches": "Discover your people" };
    document.title = `${titles[pathname] || "Your conversation"} · PersonaMatch`;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pm_user") || "null"); }
    catch { return null; }
  });
  return (
    <BrowserRouter>
      <RouteEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="app-shell">
        <Navbar user={user} setUser={setUser} />
        <main id="main-content" className="app-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/chat/:otherId/:otherName" element={user ? <Chat user={user} /> : <Navigate to="/login" replace />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" replace />} />
            <Route path="/questionnaire" element={user ? <Questionnaire user={user} /> : <Navigate to="/login" replace />} />
            <Route path="/matches" element={user ? <Matches user={user} /> : <Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to={user ? "/profile" : "/login"} replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
export default App;
