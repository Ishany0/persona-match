import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories, submitQuestionnaire } from "../api";
import CATEGORY_OPTIONS from "../categoryOptions";
import { Icon, PageHeading, StatusMessage } from "../components/UI";
import "../styles/Workspace.css";

const CATEGORY_DETAILS = {
  "Study Partner": { icon: "book", description: "A little focus. A little company.", prompt: "Think subjects, study rhythms, and what helps you focus.", tone: "peach" },
  "Project Teammate": { icon: "code", description: "Good ideas, better together.", prompt: "Choose the skills, interests, and ways of working that matter to you.", tone: "lavender" },
  Roommate: { icon: "home", description: "Make your space feel like home.", prompt: "The everyday things make the difference. Share your habits and routines.", tone: "sage" },
  Mentor: { icon: "compass", description: "A fresh perspective on what's next.", prompt: "Tell us the topics you would like guidance on or want to explore.", tone: "peach" },
};

function combineTags(selected, custom) {
  return [...new Set([...selected, ...custom.split(",")].map((tag) => tag.trim().toLowerCase()).filter(Boolean))];
}

export default function Questionnaire({ user }) {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedCategory, setSavedCategory] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getCategories().then((cats) => {
      if (!active) return;
      setCategories(cats);
      setCategory((previous) => cats.includes(requestedCategory) ? requestedCategory : cats.includes(previous) ? previous : cats[0] || "");
    }).catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [requestedCategory, retry]);

  const answer = answers[category] || { selected: [], custom: "" };
  const tags = combineTags(answer.selected, answer.custom);
  const details = CATEGORY_DETAILS[category] || CATEGORY_DETAILS["Study Partner"];

  function updateAnswer(next) {
    setAnswers((previous) => ({ ...previous, [category]: { ...(previous[category] || { selected: [], custom: "" }), ...next } }));
    setSavedCategory("");
    setError("");
  }

  function toggleTag(tag) {
    updateAnswer({ selected: answer.selected.includes(tag) ? answer.selected.filter((item) => item !== tag) : [...answer.selected, tag] });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving || !category) return;
    if (!tags.length) { setError("Choose at least one preference or add a tag of your own."); return; }
    setSaving(true);
    setError("");
    setSavedCategory("");
    try {
      await submitQuestionnaire(user.id, category, tags);
      setSavedCategory(category);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  if (!user) return null;

  return (
    <div className="page workspace-page preferences-page">
      <PageHeading eyebrow="YOUR PREFERENCES" title={<>A little about you.<br /><em>A better kind of connection.</em></>} description="Start with what matters to you. We'll look for people with a little overlap." />
      <div className="preferences-layout">
        <form className="preferences-form card" onSubmit={handleSubmit} aria-busy={loading || saving}>
          <div className="preference-section">
            <div className="step-heading"><span className="step-number">01</span><div><h2>Who are you looking for?</h2><p>Choose one connection type to get started.</p></div></div>
            {loading ? <div className="category-skeleton" aria-label="Loading connection types"><span /><span /><span /><span /></div> : (
              <div className="preference-categories" role="group" aria-label="Connection type">
                {categories.map((item) => {
                  const info = CATEGORY_DETAILS[item] || CATEGORY_DETAILS["Study Partner"];
                  return <button key={item} type="button" className={`preference-category ${category === item ? "is-selected" : ""}`} aria-pressed={category === item} disabled={saving} onClick={() => { setCategory(item); setError(""); setSavedCategory(""); }}><span className={`category-icon tone-${info.tone}`}><Icon name={info.icon} /></span><span><strong>{item}</strong><small>{info.description}</small></span><span className="category-check">{category === item && <Icon name="check" size={12} />}</span></button>;
                })}
              </div>
            )}
          </div>
          {category && <div className="preference-section preference-tags-section">
            <div className="step-heading"><span className="step-number">02</span><div><h2>What sounds like you?</h2><p>{details.prompt}</p></div></div>
            <div className="preference-tags" role="group" aria-label={`${category} preferences`}>
              {(CATEGORY_OPTIONS[category] || []).map((tag) => <button type="button" key={tag} className={`preference-tag ${answer.selected.includes(tag) ? "is-selected" : ""}`} aria-pressed={answer.selected.includes(tag)} disabled={saving} onClick={() => toggleTag(tag)}><Icon name={answer.selected.includes(tag) ? "check" : "plus"} size={14} />{tag}</button>)}
            </div>
            <div className="field custom-tags-field"><label htmlFor="custom-tags">Anything else? <span className="optional-label">Optional</span></label><input id="custom-tags" value={answer.custom} disabled={saving} onChange={(event) => updateAnswer({ custom: event.target.value })} placeholder="e.g. robotics, weekend study sessions" aria-describedby="custom-tags-hint" /><p id="custom-tags-hint" className="field-hint">Separate your own tags with commas. Saving replaces this category’s previous choices.</p></div>
          </div>}
          {error && <div className="preference-feedback"><StatusMessage>{error}</StatusMessage>{!categories.length && !loading && <button type="button" className="btn btn-secondary btn-small" onClick={() => setRetry((value) => value + 1)}><Icon name="refresh" size={16} />Try again</button>}</div>}
          {savedCategory && <div className="preference-feedback"><StatusMessage type="success">Your {savedCategory.toLowerCase()} preferences are saved.</StatusMessage><Link className="text-link" to={`/matches?category=${encodeURIComponent(savedCategory)}`}>See your matches <Icon name="arrow-right" size={16} /></Link></div>}
          <div className="preferences-footer"><span><strong>{tags.length}</strong> {tags.length === 1 ? "preference" : "preferences"} selected</span><button className="btn btn-primary" type="submit" disabled={loading || saving || !category}>{saving ? <><span className="spinner" />Saving preferences</> : <>Save preferences<Icon name="arrow-right" size={17} /></>}</button></div>
        </form>
        <aside className="preferences-aside">
          <div className="preference-note"><span className="note-symbol"><Icon name="sparkles" size={25} /></span><span className="eyebrow">THE LITTLE THINGS MATTER</span><h2>Your kind of<br /><em>people.</em></h2><p>A shared subject. A similar routine. An interest you could talk about for hours.</p><p>Your answers help us find those little things in common.</p><div className="note-illustration" aria-hidden="true"><span>you</span><span><Icon name="sparkles" size={25} /></span><span>them</span></div></div>
          <div className="preference-help"><Icon name="edit" size={18} /><p>Making a change? Saving replaces the answers for this connection type. Your other categories stay as they are.</p></div>
        </aside>
      </div>
    </div>
  );
}
