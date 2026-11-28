import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api";
import { Icon, Avatar, StatusMessage } from "../components/UI";
import "../styles/Auth.css";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const user = await loginUser(email, password);
      localStorage.setItem("pm_user", JSON.stringify(user));
      setUser(user);
      navigate("/matches");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page auth-page">
      <section className="auth-feature-card">
        <span className="eyebrow"><span className="auth-tiny-dot" /> A LITTLE MORE CONNECTED</span>
        <h1>Your people.<br />Your <em>place.</em></h1>
        <p>Good company makes campus feel like home. Pick up where you left off.</p>
        <div className="auth-connection-art" aria-hidden="true">
          <div className="auth-art-ring auth-art-ring-one" />
          <div className="auth-art-ring auth-art-ring-two" />
          <span className="auth-art-spark"><Icon name="sparkles" size={28} /></span>
          <div className="auth-person auth-person-one"><Avatar name="A" size="lg" tone="sage" /><span>The study buddy</span></div>
          <div className="auth-person auth-person-two"><Avatar name="R" size="lg" tone="lavender" /><span>The big-idea person</span></div>
          <div className="auth-person auth-person-three"><Avatar name="You" size="lg" tone="peach" /><span>You, as you are</span></div>
          <span className="auth-art-note">a little common ground.</span>
        </div>
        <div className="auth-feature-footer"><Icon name="users" size={19} /><span>Built for the people at Thapar.</span></div>
      </section>

      <section className="auth-form-column" aria-labelledby="login-heading">
        <div className="auth-form-intro"><span className="eyebrow">WELCOME BACK</span><h2 id="login-heading">Make yourself<br />at home.</h2><p>Log in to find your next campus connection.</p></div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="field"><label htmlFor="login-email">University email</label><div className="input-wrap"><Icon name="mail" className="input-icon" size={18} /><input id="login-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@thapar.edu" disabled={loading} /></div></div>
          <div className="field"><div className="auth-label-row"><label htmlFor="login-password">Password</label><Link className="text-link" to="/forgot-password">Forgot password?</Link></div><div className="input-wrap"><Icon name="lock" className="input-icon" size={18} /><input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Enter your password" disabled={loading} /><button className="input-action" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}><Icon name={showPassword ? "eye-off" : "eye"} size={18} /></button></div></div>
          {error && <StatusMessage>{error}</StatusMessage>}
          <button className="btn btn-primary btn-full auth-submit" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Logging in…</> : <>Log in <Icon name="arrow-right" size={18} /></>}</button>
        </form>
        <p className="auth-switch">New around here? <Link className="text-link" to="/register">Create an account <Icon name="arrow-up-right" size={14} /></Link></p>
        <div className="auth-campus-note"><Icon name="shield" size={17} /><span>Your university email. Your campus community.</span></div>
      </section>
    </div>
  );
}
