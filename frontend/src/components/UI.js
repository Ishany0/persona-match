import React from "react";

const paths = {
  "arrow-right": <path d="M4 12h15M13 5l7 7-7 7" />,
  "arrow-down": <path d="M12 4v15m-7-6 7 7 7-7" />,
  "arrow-left": <path d="M20 12H5m6-7-7 7 7 7" />,
  "arrow-up-right": <path d="M6 18 18 6M6 6h12v12" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  "eye-off": <><path d="m3 3 18 18M10.5 5.1A12 12 0 0 1 22 12a17 17 0 0 1-3.2 4.2M6.5 6.5A18 18 0 0 0 2 12s3.5 7 10 7a11 11 0 0 0 5-1.2M10 10a3 3 0 0 0 4 4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 4a3.5 3.5 0 0 1 0 7m3 3a6 6 0 0 1 3 5v1" /></>,
  sparkles: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM20 2v4m-2-2h4" /></>,
  book: <><path d="M12 6C9 3 4 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-2-1-7-1-10 2Zm0 0v14" /></>,
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18" />,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-8h6v8" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m16 8-2 6-6 2 2-6 6-2Z" /></>,
  message: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l1.8-4.6A8.5 8.5 0 1 1 21 11.5Z" />,
  send: <><path d="m22 2-7 20-4-9-9-4L22 2ZM11 13 22 2" /></>,
  logout: <><path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m6-4 4-4-4-4M8 12h13" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  "check-circle": <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  alert: <><path d="m10.3 4-8 14a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 7a7 7 0 0 1 11.6-2L20 8M4 16l2.9 3A7 7 0 0 0 18.5 17" /></>,
  shield: <><path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z" /><path d="m8 12 3 3 5-6" /></>,
  leaf: <><path d="M20 3S5 1 4 12c-1 8 10 11 14 3 2-4 2-12 2-12ZM3 21 14 10" /></>,
  edit: <path d="m15 5 4 4M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15l-1 5Z" />,
};

export function Icon({ name, size = 20, ...props }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name] || paths.sparkles}</svg>;
}

export function BrandMark({ className = "" }) {
  return <svg className={className} width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" rx="13" fill="currentColor" /><path d="M11 26V15a5 5 0 0 1 10 0v5H11m9 5a5 5 0 0 0 10 0V14m0 6H20" stroke="#fffaf4" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Avatar({ name = "?", size = "md", tone = "peach", className = "" }) {
  const initials = name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "?";
  return <span className={`avatar avatar-${size} avatar-${tone} ${className}`} aria-hidden="true">{initials}</span>;
}

export function StatusMessage({ children, type = "error" }) {
  if (!children) return null;
  return <div className={`status-message status-${type}`} role={type === "error" ? "alert" : "status"}><Icon name={type === "error" ? "alert" : "check-circle"} size={18} /><div>{children}</div></div>;
}

export function PageHeading({ eyebrow, title, description, children }) {
  return <header className="page-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{children && <div className="page-heading-actions">{children}</div>}</header>;
}

// Original vector artwork: decorative sample portraits, never account photos.
export function Portrait({ variant = "aanya", className = "" }) {
  if (variant === "dev") {
    return <svg className={className} viewBox="0 0 240 240" fill="none" aria-hidden="true"><rect width="240" height="240" rx="24" fill="#DAD8EA" /><circle cx="198" cy="44" r="24" fill="#E9E7F3" /><path d="M21 240c8-62 43-83 98-83s91 21 100 83" fill="#7A8064" /><path d="M103 153h36v33c-8 12-30 12-36 0v-33Z" fill="#BD7D56" /><path d="M71 99c-5-42 9-68 49-68s61 28 51 73l-6 42c-4 30-28 45-45 45s-42-15-46-45l-3-47Z" fill="#C89068" /><path d="M69 108c-17-12-6-44 7-53-7-21 18-36 40-25 29-19 51 5 48 18 23 10 18 36 7 54-5-17-13-35-18-44-20 18-49 9-59 6-8 17-15 31-25 44Z" fill="#33322E" /><path d="M106 145c9 7 21 7 30-1" stroke="#6F4633" strokeWidth="3" strokeLinecap="round" /><path d="M121 115v15h6" stroke="#A56846" strokeWidth="3" strokeLinecap="round" /><rect x="78" y="103" width="37" height="25" rx="10" stroke="#38342E" strokeWidth="4" /><rect x="127" y="103" width="37" height="25" rx="10" stroke="#38342E" strokeWidth="4" /><path d="M115 112h12M69 108l9 3m86 0 8-4" stroke="#38342E" strokeWidth="4" /><circle cx="98" cy="115" r="2.7" fill="#38342E" /><circle cx="143" cy="115" r="2.7" fill="#38342E" /><path d="m86 186 33 26 34-26M120 212v28" stroke="#AFB59B" strokeWidth="3" /></svg>;
  }
  return <svg className={className} viewBox="0 0 240 260" fill="none" aria-hidden="true"><rect width="240" height="260" rx="24" fill="#DFE7D7" /><path d="M199 0v260M0 67h240" stroke="#F0F3EB" strokeWidth="2" /><circle cx="43" cy="52" r="22" fill="#C7D7BC" /><path d="M67 116c-4-45 9-82 51-82 43 0 63 33 62 84l8 105H50l17-107Z" fill="#38322E" /><path d="M13 260c6-53 45-78 107-78s99 25 107 78" fill="#B95E44" /><path d="M102 164h36v35c-10 14-28 14-36 0v-35Z" fill="#BC805F" /><path d="M76 107c0-36 15-56 44-56s47 20 46 56l-4 37c-2 29-24 49-42 49-17 0-40-20-43-49l-1-37Z" fill="#D49E79" /><path d="M71 113c21-7 34-25 39-45 15 20 33 35 61 38-2-39-22-62-52-62S73 64 71 113Z" fill="#38322E" /><path d="M90 117c5-3 10-3 15-1m31 0c5-3 10-3 14 0" stroke="#5A3F32" strokeWidth="3" strokeLinecap="round" /><circle cx="99" cy="126" r="3" fill="#39312B" /><circle cx="141" cy="126" r="3" fill="#39312B" /><path d="m119 127-3 15h8" stroke="#B77F5B" strokeWidth="3" strokeLinecap="round" /><path d="M106 155c8 8 21 8 29 0" stroke="#88523E" strokeWidth="3" strokeLinecap="round" /><circle cx="77" cy="143" r="6" stroke="#E7BD76" strokeWidth="3" /><circle cx="165" cy="143" r="6" stroke="#E7BD76" strokeWidth="3" /><path d="m93 199 26 24 29-24M119 223v37" stroke="#E3A48C" strokeWidth="3" /><path d="M53 236h24m-12-12v24" stroke="#D58E73" strokeWidth="2" /></svg>;
}
