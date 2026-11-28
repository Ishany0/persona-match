import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories, getMatches } from "../api";
import { Avatar, Icon, PageHeading, StatusMessage } from "../components/UI";
import "../styles/Workspace.css";

const CATEGORY_ICONS = { "Study Partner": "book", "Project Teammate": "code", Roommate: "home", Mentor: "compass" };
const AVATAR_TONES = ["peach", "sage", "lavender"];

function MatchSkeleton() {
  return <article className="person-card match-skeleton" aria-hidden="true"><div className="skeleton-avatar" /><div className="skeleton-line medium" /><div className="skeleton-line short" /><div className="skeleton-line" /><div className="skeleton-line" /><div className="skeleton-chips"><span /><span /></div><div className="skeleton-button" /></article>;
}

export default function Matches({ user }) {
  const [searchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [matches, setMatches] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const userId = user?.id;

  useEffect(() => {
    let active = true;
    setCategoriesLoading(true);
    setCategoryError("");
    getCategories().then((cats) => {
      if (!active) return;
      setCategories(cats);
      setCategory((previous) => cats.includes(requestedCategory) ? requestedCategory : cats.includes(previous) ? previous : cats[0] || "");
      if (!cats.length) setLoading(false);
    }).catch((err) => { if (active) { setCategoryError(err.message); setLoading(false); } })
      .finally(() => { if (active) setCategoriesLoading(false); });
    return () => { active = false; };
  }, [requestedCategory, retry]);

  useEffect(() => {
    if (!category || !userId) return undefined;
    let active = true;
    setLoading(true);
    setError("");
    setMatches([]);
    getMatches(userId, category).then((result) => { if (active) setMatches(result); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category, userId, retry]);

  const filteredMatches = useMemo(() => {
    const search = query.trim().toLowerCase();
    return search ? matches.filter((match) => [match.name, match.bio, ...(match.tags || [])].filter(Boolean).join(" ").toLowerCase().includes(search)) : matches;
  }, [matches, query]);

  if (!user) return null;
  const preferencesUrl = category ? `/questionnaire?category=${encodeURIComponent(category)}` : "/questionnaire";
  const visibleError = categoryError || error;
  const isLoading = loading || categoriesLoading;
  const needsPreferences = error.toLowerCase().includes("questionnaire");

  return (
    <div className="page workspace-page matches-page">
      <PageHeading eyebrow="A LITTLE OVERLAP. A LOT OF POSSIBILITY." title={<>Meet your <em>kind of people.</em></>} description="Campus connections, brought a little closer by what you have in common."><Link className="btn btn-secondary" to={preferencesUrl}><Icon name="edit" size={16} />Edit preferences</Link></PageHeading>
      <div className="match-category-bar" role="group" aria-label="Match category">
        {categoriesLoading && !categories.length ? <span className="muted">Loading connection types…</span> : categories.map((item) => <button key={item} type="button" className={`match-category ${category === item ? "is-selected" : ""}`} aria-pressed={category === item} onClick={() => { setCategory(item); setQuery(""); }}><Icon name={CATEGORY_ICONS[item] || "users"} size={17} />{item}</button>)}
      </div>
      <section className="match-results" aria-labelledby="results-heading" aria-busy={isLoading}>
        <div className="results-toolbar"><div><h2 id="results-heading">{category ? `${category} matches` : "Your matches"}</h2><p>{isLoading ? "Finding your overlap…" : visibleError ? "A good connection starts with your preferences." : `${matches.length} ${matches.length === 1 ? "person" : "people"} · ranked by compatibility`}</p></div><div className="match-search"><Icon name="search" size={17} /><label className="sr-only" htmlFor="match-search">Search your matches</label><input id="match-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search names or interests" disabled={isLoading || Boolean(visibleError)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><Icon name="close" size={15} /></button>}</div></div>
        {isLoading ? <div className="people-grid"><MatchSkeleton /><MatchSkeleton /><MatchSkeleton /></div> : visibleError ? <div className="match-empty-state card"><span className="empty-state-symbol"><Icon name={needsPreferences ? "sparkles" : "alert"} size={28} /></span><h3>{needsPreferences ? "Let's find your starting point." : "We couldn't load your matches."}</h3>{needsPreferences ? <p>Add your preferences for {category.toLowerCase()} connections to see who shares your interests.</p> : <StatusMessage>{visibleError}</StatusMessage>}<div className="empty-state-actions">{needsPreferences ? <Link className="btn btn-primary" to={preferencesUrl}>Set my preferences<Icon name="arrow-right" size={17} /></Link> : <button className="btn btn-secondary" type="button" onClick={() => setRetry((value) => value + 1)}><Icon name="refresh" size={16} />Try again</button>}</div></div> : !filteredMatches.length ? <div className="match-empty-state card"><span className="empty-state-symbol"><Icon name={query ? "search" : "users"} size={30} /></span><h3>{query ? "No matches for that search." : "Your people are still out there."}</h3><p>{query ? "Try another name or interest, or clear your search to see everyone." : "No matching profiles in this category yet. Update your preferences or check back as more people join."}</p>{query ? <button className="btn btn-secondary" type="button" onClick={() => setQuery("")}>Clear search</button> : <Link className="btn btn-primary" to={preferencesUrl}>Explore my preferences<Icon name="arrow-right" size={17} /></Link>}</div> : <div className="people-grid">{filteredMatches.map((match, index) => <article className={`person-card person-tone-${AVATAR_TONES[index % AVATAR_TONES.length]}`} key={match.user_id}>
          <div className="person-card-top"><Avatar name={match.name} size="lg" tone={AVATAR_TONES[index % AVATAR_TONES.length]} /><span className="compatibility-score"><Icon name="sparkles" size={13} />{Math.round(match.score * 100)}% match</span></div>
          <h3>{match.name}</h3><p className="person-connection"><Icon name={CATEGORY_ICONS[category] || "users"} size={13} />{category}</p>
          <p className={`person-bio ${!match.bio ? "is-empty" : ""}`}>{match.bio || "No bio added yet. Start a conversation to get to know each other."}</p>
          <div className="person-interests-label">THEIR PREFERENCES</div><div className="person-tags">{(match.tags || []).map((tag, tagIndex) => <span className="chip" key={`${tag}-${tagIndex}`}>{tag}</span>)}</div>
          <Link className="person-message-link" to={`/chat/${match.user_id}/${encodeURIComponent(match.name)}`}><span><Icon name="message" size={17} />Say hello</span><Icon name="arrow-up-right" size={17} /></Link>
        </article>)}</div>}
      </section>
      <div className="matches-explainer"><Icon name="sparkles" size={17} /><p>A match score reflects overlap in your category preferences. A conversation tells you the rest.</p></div>
    </div>
  );
}
