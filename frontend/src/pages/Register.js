import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser, resendVerification } from "../api";
import { Icon, StatusMessage } from "../components/UI";
import "../styles/Auth.css";

const steps = [
  { number: "01", title: "A little about you", description: "Your interests, your personality, your world." },
  { number: "02", title: "Find your common ground", description: "Choose a connection and share what matters." },
  { number: "03", title: "Turn a match into a hello", description: "Meet someone who gets your kind of campus." },
];

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState(false);
  const [resending, setResending] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError(""); setNotice(""); setResendMessage(""); setLoading(true);
    try {
      const result = await registerUser(name, email, password);
      setNotice(result.message || "Account created. Verify your Thapar email before logging in.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (resending) return;
    setResendMessage(""); setResendError(false); setResending(true);
    try {
      const result = await resendVerification(email);
      setResendMessage(result.message);
    } catch (err) {
      setResendError(true); setResendMessage(err.message);
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="page auth-page auth-register-page">
      <section className="auth-feature-card auth-feature-register">
        <span className="eyebrow"><span className="auth-tiny-dot" /> YOUR CAMPUS, A LITTLE CLOSER</span>
        <h1>Good things<br />start with<br /><em>good people.</em></h1>
        <p>For the late-night study sessions, the ideas worth building, and everything in between.</p>
        <ol className="auth-steps">{steps.map((step) => <li key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
        <div className="auth-feature-footer"><Icon name="sparkles" size={19} /><span>A place for every kind of you.</span></div>
      </section>

      <section className="auth-form-column" aria-labelledby="register-heading">
        {notice ? <div className="auth-success"><div className="auth-success-icon"><Icon name="mail" size={30} /></div><span className="eyebrow">ONE MORE LITTLE STEP</span><h2 id="register-heading">Make it official.</h2><p>Verify <strong>{email}</strong> using your verification link, then come back and log in.</p><StatusMessage type="success">{notice}</StatusMessage><Link className="btn btn-primary btn-full" to="/login">Continue to log in <Icon name="arrow-right" size={18} /></Link><button type="button" className="btn btn-ghost btn-full" onClick={handleResend} disabled={resending}>{resending ? "Requesting another link…" : "Resend verification link"}</button>{resendMessage && <StatusMessage type={resendError ? "error" : "success"}>{resendMessage}</StatusMessage>}<p className="auth-success-hint">Already used your link? You're ready to log in.</p></div> : <>
          <div className="auth-form-intro"><span className="eyebrow">MAKE ROOM FOR YOUR PEOPLE</span><h2 id="register-heading">Let's get to<br />know you.</h2><p>Your next connection starts right here.</p></div>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field"><label htmlFor="register-name">Full name</label><div className="input-wrap"><Icon name="user" className="input-icon" size={18} /><input id="register-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" disabled={loading} /></div></div>
            <div className="field"><label htmlFor="register-email">University email</label><div className="input-wrap"><Icon name="mail" className="input-icon" size={18} /><input id="register-email" name="email" type="email" autoComplete="email" placeholder="you@thapar.edu" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={loading} aria-describedby="register-email-hint" /></div><p id="register-email-hint" className="field-hint">Use your official @thapar.edu address.</p></div>
            <div className="field"><label htmlFor="register-password">Create a password</label><div className="input-wrap"><Icon name="lock" className="input-icon" size={18} /><input id="register-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required placeholder="Make it a good one" disabled={loading} aria-describedby="register-password-hint" /><button className="input-action" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}><Icon name={showPassword ? "eye-off" : "eye"} size={18} /></button></div><p id="register-password-hint" className="field-hint">At least 8 characters, with letters and numbers.</p></div>
            {error && <StatusMessage>{error}</StatusMessage>}
            <button className="btn btn-primary btn-full auth-submit" type="submit" disabled={loading}>{loading ? <><span className="spinner" /> Creating your account…</> : <>Create account <Icon name="arrow-right" size={18} /></>}</button>
          </form>
          <p className="auth-switch">Already part of the circle? <Link className="text-link" to="/login">Log in <Icon name="arrow-up-right" size={14} /></Link></p>
          <div className="auth-campus-note"><Icon name="shield" size={17} /><span>Verify your university email to start connecting.</span></div>
        </>}
      </section>
    </div>
  );
}
