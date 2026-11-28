import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getConversation, sendMessage } from "../api";
import { Avatar, Icon, StatusMessage } from "../components/UI";
import "../styles/Workspace.css";

function messageDate(value) {
  if (!value) return null;
  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value) ? `${value.replace(" ", "T")}Z` : value;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

export default function Chat({ user }) {
  const { otherId, otherName } = useParams();
  const name = otherName || "Your connection";
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [readError, setReadError] = useState("");
  const [sendError, setSendError] = useState("");
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const refreshRef = useRef(null);
  const sendingRef = useRef(false);
  const keepAtBottom = useRef(true);
  const activeChat = useRef("");
  const userId = user?.id;
  const chatKey = `${userId}:${otherId}`;

  useEffect(() => {
    let active = true;
    let pending = false;
    activeChat.current = chatKey;
    keepAtBottom.current = true;
    sendingRef.current = false;
    setMessages([]);
    setBody("");
    setLoading(true);
    setSending(false);
    setReadError("");
    setSendError("");
    async function refresh() {
      if (pending || !userId) return;
      pending = true;
      try {
        const conversation = await getConversation(userId, otherId);
        if (!active) return;
        setMessages((previous) => JSON.stringify(previous) === JSON.stringify(conversation) ? previous : conversation);
        setReadError("");
      } catch (err) { if (active) setReadError(err.message); }
      finally { pending = false; if (active) setLoading(false); }
    }
    refreshRef.current = refresh;
    refresh();
    const interval = window.setInterval(refresh, 3000);
    return () => { active = false; window.clearInterval(interval); if (activeChat.current === chatKey) activeChat.current = ""; };
  }, [userId, otherId, chatKey]);

  useEffect(() => {
    if (keepAtBottom.current && messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, loading]);

  async function handleSend(event) {
    event.preventDefault();
    const text = body.trim();
    if (!text || sendingRef.current || text.length > 4000) return;
    const sentTo = chatKey;
    sendingRef.current = true;
    setSending(true);
    setSendError("");
    try {
      await sendMessage(userId, otherId, text);
      if (activeChat.current !== sentTo) return;
      setBody("");
      keepAtBottom.current = true;
      await refreshRef.current?.();
    } catch (err) { if (activeChat.current === sentTo) setSendError(err.message); }
    finally {
      if (activeChat.current === sentTo) {
        sendingRef.current = false;
        setSending(false);
        window.requestAnimationFrame(() => inputRef.current?.focus());
      }
    }
  }

  if (!user) return null;

  return (
    <div className="page workspace-page conversation-page">
      <div className="conversation-breadcrumb"><Link className="text-link" to="/matches"><Icon name="arrow-left" size={16} />Back to matches</Link><span>YOUR CONNECTIONS</span></div>
      <div className="conversation-layout">
        <section className="conversation-panel card" aria-label={`Conversation with ${name}`}>
          <header className="conversation-header"><Avatar name={name} tone="sage" /><div><h1>{name}</h1><p>Your PersonaMatch connection</p></div><span className="conversation-header-symbol" aria-hidden="true"><Icon name="message" size={21} /></span></header>
          {readError && <div className="conversation-feedback"><StatusMessage>{readError}</StatusMessage><button type="button" className="text-link" onClick={() => refreshRef.current?.()}><Icon name="refresh" size={14} />Retry</button></div>}
          <div className="conversation-messages" ref={messagesRef} role="log" aria-label="Messages" aria-live="polite" aria-busy={loading} onScroll={() => { const panel = messagesRef.current; if (panel) keepAtBottom.current = panel.scrollHeight - panel.scrollTop - panel.clientHeight < 80; }}>
            {loading ? <div className="conversation-loading"><span className="spinner" /><span>Loading your conversation…</span></div> : messages.length === 0 ? <div className="conversation-empty"><div className="conversation-empty-avatars"><Avatar name={user.name} size="lg" tone="peach" /><span><Icon name="sparkles" size={18} /></span><Avatar name={name} size="lg" tone="sage" /></div><h2>Every connection<br />starts with a hello.</h2><p>Introduce yourself to {name.split(" ")[0]}. A shared interest is always a good place to start.</p></div> : <><div className="conversation-start-label"><span>Your conversation with {name.split(" ")[0]}</span></div>{messages.map((message, index) => {
              const mine = String(message.sender_id) === String(userId);
              const date = messageDate(message.sent_at);
              return <div className={`message-row ${mine ? "is-mine" : "is-theirs"}`} key={`${message.sent_at}-${message.sender_id}-${index}`}><div className="message-content"><span className="sr-only">{mine ? "You" : name}: </span><p className="message-bubble">{message.body}</p>{date && <time dateTime={date.toISOString()} title={date.toLocaleString()}>{date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</time>}</div></div>;
            })}</>}
          </div>
          {sendError && <div className="conversation-feedback"><StatusMessage>{sendError}</StatusMessage></div>}
          <form className="conversation-composer" onSubmit={handleSend}><label className="sr-only" htmlFor="message-body">Your message to {name}</label><div className="composer-input-row"><textarea id="message-body" ref={inputRef} rows={2} maxLength={4000} value={body} disabled={sending} onChange={(event) => { setBody(event.target.value); if (sendError) setSendError(""); }} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form.requestSubmit(); } }} placeholder={`Say hello to ${name.split(" ")[0]}…`} aria-describedby="compose-hint" /><button className="btn btn-primary composer-send" type="submit" disabled={!body.trim() || sending} aria-label={sending ? "Sending message" : "Send message"}>{sending ? <span className="spinner" /> : <Icon name="send" size={19} />}</button></div><div id="compose-hint" className="composer-hint"><span>Enter to send · Shift + Enter for a new line</span><span>{body.length.toLocaleString()} / 4,000</span></div></form>
        </section>
        <aside className="conversation-aside"><div className="conversation-person-card"><Avatar name={name} size="lg" tone="sage" /><h2>{name}</h2><span className="connection-label">PersonaMatch connection</span><div className="conversation-aside-line" /><Icon name="leaf" size={24} /><h3>Let the conversation grow.</h3><p>Ask about a current project, a favourite subject, or something they're excited to learn.</p></div><p className="conversation-kindness"><Icon name="users" size={17} />A little curiosity. A little kindness.</p></aside>
      </div>
    </div>
  );
}
