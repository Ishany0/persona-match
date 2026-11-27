import React, { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setNotice(""); setLoading(true);
    try { const r = await forgotPassword(email); setNotice(r.message); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <h2>Forgot your password?</h2>
        <p>Enter your email and we'll send you a reset link.</p>
        <form onSubmit={handleSubmit}>
          <label>University email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@thapar.edu" />
          {error && <p className="error-text">{error}</p>}
          {notice && <p className="status-text">{notice}</p>}
          <button className="btn btn-primary full" type="submit" disabled={loading}>{loading ? "Sending..." : "Send reset link →"}</button>
        </form>
        <p className="auth-foot"><Link to="/login">Back to log in</Link></p>
      </div>
    </div>
  );
}