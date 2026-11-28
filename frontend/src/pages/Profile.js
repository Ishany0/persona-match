import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile, updateProfile } from "../api";
import { Icon, Avatar, StatusMessage, PageHeading } from "../components/UI";
import "../styles/Auth.css";

const suggestedTags = ["Night owl", "Creative", "Planner", "Easygoing", "Curious", "Introvert", "Extrovert", "Early bird"];
const splitTags = (value) => value.split(",").map((tag) => tag.trim()).filter(Boolean);

export default function Profile({ user, setUser }) {
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState("");
  const [personalityTags, setPersonalityTags] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [reload, setReload] = useState(0);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    let active = true;
    setLoading(true); setLoadError("");
    getProfile(userId).then((profile) => {
      if (!active) return;
      setBio(profile.bio || "");
      setInterests((profile.interests || []).join(", "));
      setPersonalityTags((profile.personality_tags || []).join(", "));
    }).catch((err) => {
      if (active) setLoadError(err.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [userId, reload]);

  async function handleSave(e) {
    e.preventDefault();
    if (saving || loading || loadError) return;
    setSaving(true); setStatus(""); setError("");
    try {
      const updated = await updateProfile(user.id, bio, splitTags(interests), splitTags(personalityTags));
      const merged = { ...user, ...updated };
      localStorage.setItem("pm_user", JSON.stringify(merged));
      setUser(merged);
      setStatus("Your profile is saved. Looking good!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function updateField(setter, value) {
    setter(value);
    setStatus(""); setError("");
  }

  function toggleTag(tag) {
    const selected = splitTags(personalityTags);
    const exists = selected.some((value) => value.toLowerCase() === tag.toLowerCase());
    updateField(setPersonalityTags, (exists ? selected.filter((value) => value.toLowerCase() !== tag.toLowerCase()) : [...selected, tag]).join(", "));
  }

  if (!user) return null;
  const interestList = splitTags(interests);
  const tagList = splitTags(personalityTags);
  const filled = [Boolean(bio.trim()), interestList.length > 0, tagList.length > 0];
  const completion = Math.round(filled.filter(Boolean).length / 3 * 100);

  return (
    <div className="page workspace-page profile-page">
      <PageHeading eyebrow="YOUR LITTLE CORNER" title="A little more you." description="Give your next connection something to say hello about." />
      {loadError && <div className="profile-load-error"><StatusMessage>{loadError}</StatusMessage><button type="button" className="btn btn-secondary btn-small" onClick={() => setReload((value) => value + 1)}><Icon name="refresh" size={16} /> Try again</button></div>}
      <div className="profile-layout">
        <form className="profile-editor card" onSubmit={handleSave} aria-busy={loading || saving}>
          <div className="profile-editor-heading"><div className="profile-editor-icon"><Icon name="edit" size={21} /></div><div><h2>The person behind the profile</h2><p>Keep it honest. Keep it you.</p></div></div>
          {loading && <p className="profile-loading" role="status"><span className="spinner" /> Loading your profile…</p>}
          <fieldset disabled={loading || saving || Boolean(loadError)}>
            <div className="profile-account-row"><div className="field"><label htmlFor="profile-name">Display name <Icon name="lock" size={13} /></label><input id="profile-name" value={user.name || ""} readOnly autoComplete="name" /><p className="field-hint">The name you joined with.</p></div><div className="field"><label htmlFor="profile-email">University email <Icon name="lock" size={13} /></label><input id="profile-email" type="email" value={user.email || ""} readOnly autoComplete="email" /></div></div>
            <div className="field"><label htmlFor="profile-bio">Your introduction <span className="profile-optional">A few words go a long way</span></label><textarea id="profile-bio" rows={4} value={bio} onChange={(e) => updateField(setBio, e.target.value)} placeholder="Usually found in the library, always up for a good project. Tell us a little about your world…" /></div>
            <div className="field"><label htmlFor="profile-interests">Things you're into</label><input id="profile-interests" value={interests} onChange={(e) => updateField(setInterests, e.target.value)} placeholder="Music, machine learning, football, coffee…" aria-describedby="profile-interests-hint" /><p className="field-hint" id="profile-interests-hint">Separate each interest with a comma.</p></div>
            <div className="field"><label htmlFor="profile-personality">Your kind of energy</label><p className="field-hint profile-tag-help">Tap a few that feel like you, or add your own.</p><div className="profile-suggestions">{suggestedTags.map((tag) => { const selected = tagList.some((value) => value.toLowerCase() === tag.toLowerCase()); return <button type="button" key={tag} className={`profile-suggestion${selected ? " is-selected" : ""}`} onClick={() => toggleTag(tag)} aria-pressed={selected}><Icon name={selected ? "check" : "plus"} size={13} />{tag}</button>; })}</div><input id="profile-personality" value={personalityTags} onChange={(e) => updateField(setPersonalityTags, e.target.value)} placeholder="Your personality, separated by commas" /></div>
            <div className="profile-save-row"><p><Icon name="check-circle" size={16} /> Make a little room for yourself.</p><button className="btn btn-primary" type="submit" disabled={saving || loading || Boolean(loadError)}>{saving ? <><span className="spinner" /> Saving…</> : <>Save changes <Icon name="arrow-right" size={17} /></>}</button></div>
          </fieldset>
          {error && <StatusMessage>{error}</StatusMessage>}
          {status && <StatusMessage type="success">{status}</StatusMessage>}
        </form>

        <aside className="profile-sidebar" aria-label="Profile preview and next steps">
          <div className="profile-preview-label"><span className="eyebrow">YOUR PROFILE, AT A GLANCE</span><span className="profile-live"><span /> Live preview</span></div>
          <article className="profile-preview card">
            <div className="profile-preview-cover"><span className="profile-cover-circle" /><span className="profile-cover-star"><Icon name="sparkles" size={29} /></span><span className="profile-cover-note">nice to meet you.</span></div>
            <div className="profile-preview-content"><Avatar name={user.name} size="lg" tone="peach" /><h2>{user.name}</h2><p className="profile-preview-campus">Part of the Thapar community</p><p className={`profile-preview-bio${bio.trim() ? "" : " is-placeholder"}`}>{bio.trim() || "Your introduction goes here. A few words can be the start of a great conversation."}</p>{interestList.length > 0 && <div className="profile-preview-section"><h3><Icon name="leaf" size={14} /> Into these things</h3><div className="profile-preview-tags">{interestList.map((tag, index) => <span className="chip" key={`${tag}-${index}`}>{tag}</span>)}</div></div>}{tagList.length > 0 && <div className="profile-preview-section"><h3><Icon name="sparkles" size={14} /> A little like this</h3><div className="profile-preview-tags profile-personality-tags">{tagList.map((tag, index) => <span className="chip" key={`${tag}-${index}`}>{tag}</span>)}</div></div>}</div>
          </article>
          <section className="profile-completion"><div><h3>A fuller picture of you</h3><strong>{completion}%</strong></div><div className="profile-progress" role="progressbar" aria-label="Profile fields completed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={completion}><span style={{ width: `${completion}%` }} /></div><div className="profile-checklist">{["Introduction", "Interests", "Personality"].map((label, index) => <span key={label} className={filled[index] ? "is-done" : ""}><Icon name={filled[index] ? "check-circle" : "plus"} size={14} />{label}</span>)}</div></section>
          <Link className="profile-next" to="/questionnaire"><span className="profile-next-icon"><Icon name="compass" size={23} /></span><div><h3>Ready to find your people?</h3><p>Your questionnaire shapes your matches.</p></div><Icon name="arrow-up-right" size={20} /></Link>
        </aside>
      </div>
    </div>
  );
}
