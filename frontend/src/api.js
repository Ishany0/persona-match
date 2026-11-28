// api.js
// Small wrapper around fetch so we don't repeat ourselves in every page.
// Backend is expected to be running on localhost:5000 (see backend/app.py).

const BASE_URL = `${(process.env.REACT_APP_API_URL || "http://localhost:5000").replace(/\/$/, "")}/api`;

async function request(path, options = {}) {
  let accessToken;
  try {
    accessToken = JSON.parse(localStorage.getItem("pm_user") || "null")?.access_token;
  } catch {
    // A malformed saved session must not prevent login or public requests.
  }
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "something went wrong");
  }

  return data;
}

export const registerUser = (name, email, password) =>
  request("/register", { method: "POST", body: JSON.stringify({ name, email, password }) });

export const loginUser = (email, password) =>
  request("/login", { method: "POST", body: JSON.stringify({ email, password }) });

export const getProfile = (userId) => request(`/profile/${userId}`);

export const updateProfile = (userId, bio, interests, personality_tags) =>
  request(`/profile/${userId}`, {
    method: "PUT",
    body: JSON.stringify({ bio, interests, personality_tags }),
  });

export const getCategories = () => request("/categories");

export const submitQuestionnaire = (userId, category, tags) =>
  request("/questionnaire", {
    method: "POST",
    body: JSON.stringify({ user_id: userId, category, tags }),
  });

export const getMatches = (userId, category) =>
  request(`/matches/${userId}/${encodeURIComponent(category)}`);

export const sendMessage = (senderId, receiverId, body) =>
  request("/messages", {
    method: "POST",
    body: JSON.stringify({ sender_id: senderId, receiver_id: receiverId, body }),
  });

export const getConversation = (userId, otherId) =>
  request(`/messages/${userId}/${otherId}`);

export const resendVerification = (email) =>
  request("/resend-verification", { method: "POST", body: JSON.stringify({ email }) });

export const forgotPassword = (email) =>
  request("/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
