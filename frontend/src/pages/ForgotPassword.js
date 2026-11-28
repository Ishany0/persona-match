import React, { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../api";
import { Icon, StatusMessage } from "../components/UI";
import "../styles/Auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (loading) return;
    setError(""); setMessage(""); setLoading(true);
    try {
      const result = await forgotPassword(email);
      setMessage(result.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page auth-page auth-recovery-page">
      <section className="auth-feature-card auth-feature-recovery">
        <span className="eyebrow"><span className="auth-tiny-dot" /> EVERYONE NEEDS A RESET SOMETIMES</span>
        <h1>Let's find<br />your way<br /><em>back in.</em></h1>
        <p>Your connections are right where you left them. A fresh password is all it takes.</p>
        <div className="recovery-illustration" aria-hidden="true"><div className="recovery-orbit" /><span className="recovery-letter"><Icon name="mail" size={64} /></span><span className="recovery-check"><Icon name="check" size={23} /></span><span className="recovery-spark"><Icon name="sparkles" size={25} /></span></div>
        <div className="auth-feature-footer"><Icon name="lock" size={18} /><span>A one-time link to a fresh start.</span></div>
      </section>
      <section className="auth-form-column" aria-labelledby="recovery-heading">
        <Link className="text-link auth-back-link" to="/login"><Icon name="arrow-left" size={16} /> Back to log in</Link>
        <div className="auth-form-intro"><span className="eyebrow">A FRESH START</span><h2 id="recovery-heading">Forgot your<br />password?</h2><p>Enter the university email associated with your account to request a reset link.</p></div>
        <form onSubmit={submit} className="auth-form"><div className="field"><label htmlFor="recovery-email">University email</label><div className="input-wrap"><Icon name="mail" className="input-icon" size={18} /><input id="recovery-email" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@thapar.edu" disabled={loading} /></div></div>{error && <StatusMessage>{error}</StatusMessage>}{message && <StatusMessage type="success">{message}</StatusMessage>}<button className="btn btn-primary btn-full auth-submit" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Requesting your link…</> : <>Send reset link <Icon name="arrow-right" size={18} /></>}</button></form>
        <p className="auth-recovery-help">Use the link to choose a new password, then log in as usual.</p>
      </section>
    </div>
  );
}
