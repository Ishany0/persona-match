import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Avatar, BrandMark, Icon } from "./UI";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    const close = event => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);

  function handleLogout() {
    localStorage.removeItem("pm_user");
    setUser(null);
    setMenuOpen(false);
    navigate("/login");
  }
  const active = path => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <header className="site-header">
      <div className="navbar">
        <Link to="/" className="brand" aria-label="PersonaMatch home"><BrandMark /><span>persona<span className="brand-light">match</span><span className="brand-period">.</span></span></Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation"><Icon name={menuOpen ? "close" : "menu"} /></button>
        <div id="primary-navigation" className={`nav-content ${menuOpen ? "is-open" : ""}`}>
          {user ? <>
            <nav className="nav-links" aria-label="Main navigation">
              <Link className={active("/matches")} aria-current={location.pathname === "/matches" ? "page" : undefined} to="/matches"><Icon name="compass" size={17} />Discover</Link>
              <Link className={active("/questionnaire")} aria-current={location.pathname === "/questionnaire" ? "page" : undefined} to="/questionnaire"><Icon name="sparkles" size={17} />Preferences</Link>
              <Link className={active("/profile")} aria-current={location.pathname === "/profile" ? "page" : undefined} to="/profile"><Icon name="user" size={17} />My profile</Link>
            </nav>
            <div className="nav-user"><Link to="/profile" className="nav-account"><Avatar name={user.name} size="sm" tone="sage" /><span>{user.name?.split(" ")[0] || "My account"}</span></Link><button className="logout-btn" onClick={handleLogout} aria-label="Log out"><Icon name="logout" size={18} /><span>Log out</span></button></div>
          </> : <>
            <nav className="nav-links guest-links" aria-label="Main navigation"><Link className="nav-link" to="/#connections">Find your people</Link><Link className="nav-link" to="/#how-it-works">How it works</Link><span className="campus-nav-label"><span />For Thapar students</span></nav>
            <div className="nav-actions"><Link className="nav-login" to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/register">Join the circle<Icon name="arrow-up-right" size={17} /></Link></div>
          </>}
        </div>
      </div>
    </header>
  );
}
