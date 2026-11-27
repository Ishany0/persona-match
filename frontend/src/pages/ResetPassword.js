import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { resetPassword } from "../api";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setNotice(""); setLoading(true);
    try { const r = await resetPassword(token, password); setNotice(r.message); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <h2>Choose a new password</h2>
        <form onSubmit={handleSubmit}>
          <label>New password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required placeholder="At least 8 characters" />
          {error && <p className="error-text">{error}</p>}
          {notice && <p className="status-text">{notice}</p>}
          <button className="btn btn-primary full" type="submit" disabled={loading}>{loading ? "Saving..." : "Reset password →"}</button>
        </form>
        <p className="auth-foot"><Link to="/login">Go to log in</Link></p>
      </div>
    </div>
  );
}