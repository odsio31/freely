/**
 * Freely Platform – API Service
 * Replaces all localStorage-based services with real Django REST API calls.
 * Place this file at: src/services/api.js
 *
 * Usage:
 *   import api from './services/api';
 *   const { user, tokens } = await api.auth.login('username', 'password');
 */

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// ── Token helpers ─────────────────────────────────────────────────────────────
const token = {
  getAccess: () => localStorage.getItem("access_token"),
  getRefresh: () => localStorage.getItem("refresh_token"),
  set: (access, refresh) => {
    localStorage.setItem("access_token", access);
    if (refresh) localStorage.setItem("refresh_token", refresh);
  },
  clear: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("userProfile");
  },
};

// ── Core fetch wrapper with auto-refresh ──────────────────────────────────────
async function request(method, path, body = null, opts = {}) {
  const headers = { "Content-Type": "application/json" };
  const access = token.getAccess();
  if (access) headers["Authorization"] = `Bearer ${access}`;

  const config = {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
    ...opts,
  };

  let res = await fetch(`${BASE_URL}${path}`, config);

  // Auto-refresh on 401
  if (res.status === 401 && token.getRefresh()) {
    const refreshRes = await fetch(`${BASE_URL}/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: token.getRefresh() }),
    });
    if (refreshRes.ok) {
      const data = await refreshRes.json();
      token.set(data.access, data.refresh);
      config.headers["Authorization"] = `Bearer ${data.access}`;
      res = await fetch(`${BASE_URL}${path}`, config);
    } else {
      token.clear();
      window.location.href = "/login";
      return;
    }
  }

  // No content
  if (res.status === 204) return null;

  const data = await res.json();
  if (!res.ok) {
    const message =
      data?.detail ||
      Object.values(data)?.[0]?.[0] ||
      `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

// Shorthand helpers
const get = (path) => request("GET", path);
const post = (path, body) => request("POST", path, body);
const put = (path, body) => request("PUT", path, body);
const patch = (path, body) => request("PATCH", path, body);
const del = (path) => request("DELETE", path);

// Multipart upload (avatar, files)
async function upload(path, formData, method = "PATCH") {
  const headers = {};
  const access = token.getAccess();
  if (access) headers["Authorization"] = `Bearer ${access}`;
  const res = await fetch(`${BASE_URL}${path}`, { method, headers, body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || "Upload failed");
  return data;
}

// ═══════════════════════════════════════════════════════════════════════════════
// API MODULES
// ═══════════════════════════════════════════════════════════════════════════════

// ── Auth ──────────────────────────────────────────────────────────────────────
const auth = {
  /**
   * Register a new user.
   * @param {{ username, email, password, password2, first_name, last_name, role }} data
   */
  register: async (data) => {
    const res = await post("/auth/register/", data);
    token.set(res.tokens.access, res.tokens.refresh);
    localStorage.setItem("userProfile", JSON.stringify(res.user));
    return res; // { user, tokens }
  },

  /**
   * Login and store tokens.
   */
  login: async (username, password) => {
    const res = await post("/auth/login/", { username, password });
    token.set(res.tokens.access, res.tokens.refresh);
    localStorage.setItem("userProfile", JSON.stringify(res.user));
    return res; // { user, tokens }
  },

  logout: async () => {
    try {
      await post("/auth/logout/", { refresh: token.getRefresh() });
    } finally {
      token.clear();
    }
  },

  /** Get or update current user profile. */
  me: {
    get: () => get("/auth/me/"),
    update: (data) => patch("/auth/me/", data),
    uploadAvatar: (file) => {
      const fd = new FormData();
      fd.append("avatar", file);
      return upload("/auth/me/", fd);
    },
  },

  isLoggedIn: () => !!token.getAccess(),

  currentUser: () => {
    const raw = localStorage.getItem("userProfile");
    return raw ? JSON.parse(raw) : null;
  },
};

// ── Users ─────────────────────────────────────────────────────────────────────
const users = {
  /** Admin only: list all users with optional filters. */
  list: ({ role, search, is_active, page } = {}) => {
    const params = new URLSearchParams();
    if (role) params.set("role", role);
    if (search) params.set("search", search);
    if (is_active !== undefined) params.set("is_active", is_active);
    if (page) params.set("page", page);
    return get(`/users/?${params}`);
  },
  get: (id) => get(`/users/${id}/`),
  update: (id, data) => patch(`/users/${id}/`, data),
  delete: (id) => del(`/users/${id}/`),
};

// ── Freelancers ───────────────────────────────────────────────────────────────
const freelancers = {
  /**
   * Search/filter freelancers.
   * @param {{ search, skill, availability, min_rate, max_rate, min_rating, ordering, page }} filters
   */
  list: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== "") params.set(k, v); });
    return get(`/freelancers/?${params}`);
  },
  get: (id) => get(`/freelancers/${id}/`),
  portfolio: (id) => get(`/freelancers/${id}/portfolio/`),
  reviews: (id) => get(`/freelancers/${id}/reviews/`),
};

// ── Projects ──────────────────────────────────────────────────────────────────
const projects = {
  /**
   * List projects with optional filters.
   * @param {{ status, category, min_budget, max_budget, skill, search, page }} filters
   */
  list: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== "") params.set(k, v); });
    return get(`/projects/?${params}`);
  },
  get: (id) => get(`/projects/${id}/`),

  /**
   * Create a project (clients only).
   * @param {{ title, description, category, budget_min, budget_max, deadline, required_skills }} data
   */
  create: (data) => post("/projects/", data),
  update: (id, data) => patch(`/projects/${id}/`, data),
  delete: (id) => del(`/projects/${id}/`),

  // Applications
  apply: (projectId, { cover_letter, proposed_rate }) =>
    post(`/projects/${projectId}/apply/`, { cover_letter, proposed_rate }),
  applications: (projectId) => get(`/projects/${projectId}/applications/`),
  acceptApplication: (projectId, appId) =>
    put(`/projects/${projectId}/applications/${appId}/accept/`),
  rejectApplication: (projectId, appId) =>
    put(`/projects/${projectId}/applications/${appId}/reject/`),
};

// ── Deliverables ──────────────────────────────────────────────────────────────
const deliverables = {
  list: () => get("/deliverables/"),
  get: (id) => get(`/deliverables/${id}/`),

  /**
   * Submit a deliverable (freelancers only).
   * @param {{ project, title, description, file_url }} data
   */
  submit: (data) => post("/deliverables/", data),
  update: (id, data) => patch(`/deliverables/${id}/`, data),

  /**
   * Review a deliverable (clients only).
   * @param {number} id
   * @param {{ action: 'approve'|'reject'|'request_revision', reviewer_notes: string }} data
   */
  review: (id, data) => post(`/deliverables/${id}/review/`, data),
};

// ── Messages ──────────────────────────────────────────────────────────────────
const messages = {
  /** List all conversations for current user. */
  conversations: () => get("/messages/"),

  /**
   * Send a message.
   * @param {{ receiver_id, content, project? }} data
   */
  send: (data) => post("/messages/send/", data),

  /** Get full conversation thread with a specific user. */
  thread: (userId) => get(`/messages/${userId}/`),

  markRead: (msgId) => put(`/messages/msg/${msgId}/read/`),
};

// ── Notifications ─────────────────────────────────────────────────────────────
const notifications = {
  list: () => get("/notifications/"),
  markRead: (id) => put(`/notifications/${id}/read/`),
  markAllRead: () => put("/notifications/read-all/"),
};

// ── Subscriptions ─────────────────────────────────────────────────────────────
const subscriptions = {
  plans: () => get("/subscriptions/plans/"),
  /**
   * Subscribe to a plan.
   * @param {{ plan_type: 'basic'|'pro'|'enterprise', duration_months: number }} data
   */
  subscribe: (data) => post("/subscriptions/subscribe/", data),
  my: () => get("/subscriptions/my/"),
};

// ── Reviews ───────────────────────────────────────────────────────────────────
const reviews = {
  /**
   * Submit a review.
   * @param {{ reviewed_user_id, project, rating, comment }} data
   */
  create: (data) => post("/reviews/", data),
  forUser: (userId) => get(`/reviews/${userId}/`),
};

// ── Payments ──────────────────────────────────────────────────────────────────
const payments = {
  list: () => get("/payments/"),
  /**
   * Request a payment (clients only).
   * @param {{ project, freelancer_id, amount_dzd, payment_method, notes }} data
   */
  request: (data) => post("/payments/request/", data),
  /** Update payment status (admin only). */
  updateStatus: (id, data) => put(`/payments/${id}/status/`, data),
};

// ── Admin ─────────────────────────────────────────────────────────────────────
const admin = {
  stats: () => get("/admin/stats/"),
  users: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== "") params.set(k, v); });
    return get(`/admin/users/?${params}`);
  },
  projects: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== "") params.set(k, v); });
    return get(`/admin/projects/?${params}`);
  },
  payments: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== "") params.set(k, v); });
    return get(`/admin/payments/?${params}`);
  },
};

// ── Default export ────────────────────────────────────────────────────────────
const api = {
  auth,
  users,
  freelancers,
  projects,
  deliverables,
  messages,
  notifications,
  subscriptions,
  reviews,
  payments,
  admin,
};

export default api;

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * MIGRATION GUIDE  (localStorage → API)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * OLD (localStorage):
 *   const user = JSON.parse(localStorage.getItem('userProfile'));
 *   const projects = JSON.parse(localStorage.getItem('publications') || '[]');
 *
 * NEW (API):
 *   const user = await api.auth.me.get();
 *   const { results: projects } = await api.projects.list({ status: 'open' });
 *
 * ── Login / Register ─────────────────────────────────────────────────────────
 * OLD: localStorage.setItem('userProfile', JSON.stringify(user))
 * NEW: await api.auth.login(username, password)   ← stores tokens automatically
 *
 * ── Dashboard Metrics (dashboardMetricsService.js) ───────────────────────────
 * OLD: reads localStorage 'projectDeliverables', 'userProfile', etc.
 * NEW: const stats = await api.admin.stats()
 *      const myDeliverables = await api.deliverables.list()
 *      const myProjects = await api.projects.list()
 *
 * ── Project Publication (projectPublicationService.js) ───────────────────────
 * OLD: localStorage.setItem('publications', ...)
 * NEW: await api.projects.create({ title, description, ... })
 *      await api.projects.list({ status: 'open' })
 *
 * ── Deliverable Service (deliverableService.js) ──────────────────────────────
 * OLD: localStorage.getItem('projectDeliverables')
 * NEW: await api.deliverables.list()
 *      await api.deliverables.submit({ project, title, description, file_url })
 *      await api.deliverables.review(id, { action: 'approve', reviewer_notes: '' })
 *
 * ── Subscription Service (subscriptionService.js) ────────────────────────────
 * OLD: localStorage.getItem('subscriptionData')
 * NEW: await api.subscriptions.my()
 *      await api.subscriptions.plans()
 *      await api.subscriptions.subscribe({ plan_type: 'pro', duration_months: 1 })
 *
 * ── Freelancer Rating (freelancerRatingService.js) ───────────────────────────
 * OLD: localStorage updates on review
 * NEW: await api.reviews.create({ reviewed_user_id, project, rating, comment })
 *
 * ── Messaging (MessagingContext.jsx) ─────────────────────────────────────────
 * OLD: localStorage 'conversations'
 * NEW: await api.messages.conversations()
 *      await api.messages.send({ receiver_id, content })
 *      await api.messages.thread(userId)
 *
 * ── Notifications (NotificationContext.jsx) ──────────────────────────────────
 * OLD: useState array, localStorage
 * NEW: await api.notifications.list()
 *      await api.notifications.markAllRead()
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */
