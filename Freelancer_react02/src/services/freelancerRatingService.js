const FREELANCER_RATINGS_KEY = 'freelancer-ratings-v1';
const FREELANCER_METRICS_KEY = 'freelancer-metrics-v1';
const FREELANCER_REVIEWS_KEY = 'freelancer-reviews-v1';
const MESSAGING_STORAGE_KEY = 'freely-shared-conversations-v1';
const MESSAGING_UPDATE_EVENT = 'freely-shared-conversations-updated';
const FREELANCER_METRICS_UPDATE_EVENT = 'freelancer-metrics-updated';
export const FREELANCER_REVIEW_EVENT = 'freelancer-review-submitted';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function toId(value) {
  return String(value ?? '').trim();
}

function isImageSource(value) {
  if (!value || typeof value !== 'string') {
    return false;
  }
  const normalized = value.trim().toLowerCase();
  return (
    normalized.startsWith('http://') ||
    normalized.startsWith('https://') ||
    normalized.startsWith('/') ||
    normalized.startsWith('data:image/')
  );
}

function buildInitials(name) {
  return (
    String(name || '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'FR'
  );
}

export function hydrateFreelancersWithRatings(freelancers) {
  const ratingsStore = readJson(FREELANCER_RATINGS_KEY, {});
  const metricsStore = readJson(FREELANCER_METRICS_KEY, {});

  return freelancers.map((freelancer) => {
    const id = toId(freelancer.id);
    const extra = ratingsStore[id] || { additionalSum: 0, additionalCount: 0 };
    const additionalSum = Number(extra.additionalSum) || 0;
    const additionalCount = Number(extra.additionalCount) || 0;

    const baseReviews = Number(freelancer.reviews) || 0;
    const baseRating = Number(freelancer.rating) || 0;
    const totalReviews = baseReviews + additionalCount;
    const weightedBaseSum = baseRating * baseReviews;
    const avg = totalReviews > 0 ? (weightedBaseSum + additionalSum) / totalReviews : baseRating;
    const metrics = metricsStore[id] || {};
    const hourlyRate = Number(metrics.hourlyRate);
    const resolvedAvatar = isImageSource(metrics.avatar) ? metrics.avatar : freelancer.avatar;

    return {
      ...freelancer,
      rating: Number(avg.toFixed(1)),
      reviews: totalReviews,
      hourlyRate: Number.isFinite(hourlyRate) && hourlyRate > 0 ? hourlyRate : freelancer.hourlyRate,
      avatar: resolvedAvatar,
      name: metrics.name || freelancer.name,
      title: metrics.title || freelancer.title,
    };
  });
}

export function hydrateFreelancersWithMetrics(freelancers) {
  return hydrateFreelancersWithRatings(freelancers);
}

export function submitFreelancerRating(freelancerId, ratingValue, reviewData = {}) {
  const numericRating = Number(ratingValue);
  if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
    return false;
  }

  const id = toId(freelancerId);
  const ratingsStore = readJson(FREELANCER_RATINGS_KEY, {});
  const current = ratingsStore[id] || { additionalSum: 0, additionalCount: 0 };

  ratingsStore[id] = {
    additionalSum: (Number(current.additionalSum) || 0) + numericRating,
    additionalCount: (Number(current.additionalCount) || 0) + 1,
  };

  writeJson(FREELANCER_RATINGS_KEY, ratingsStore);

  const reviewsStore = readJson(FREELANCER_REVIEWS_KEY, {});
  const nextReview = {
    id: `review_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    rating: numericRating,
    note: String(reviewData.note || '').trim(),
    author: String(reviewData.author || 'Client').trim() || 'Client',
    projectTitle: String(reviewData.projectTitle || 'Freelancer profile').trim() || 'Freelancer profile',
    createdAt: new Date().toISOString(),
  };

  const existingReviews = Array.isArray(reviewsStore[id]) ? reviewsStore[id] : [];
  reviewsStore[id] = [nextReview, ...existingReviews].slice(0, 20);
  writeJson(FREELANCER_REVIEWS_KEY, reviewsStore);

  window.dispatchEvent(new Event(FREELANCER_METRICS_UPDATE_EVENT));
  window.dispatchEvent(
    new CustomEvent(FREELANCER_REVIEW_EVENT, {
      detail: {
        freelancerId: id,
        review: nextReview,
      },
    })
  );
  return true;
}

export function getFreelancerReviews(freelancerId) {
  const id = toId(freelancerId);
  const reviewsStore = readJson(FREELANCER_REVIEWS_KEY, {});
  const entries = Array.isArray(reviewsStore[id]) ? reviewsStore[id] : [];

  return entries
    .map((entry) => ({
      ...entry,
      rating: Number(entry.rating) || 0,
    }))
    .filter((entry) => entry.rating >= 1 && entry.rating <= 5)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function updateFreelancerProfileMetrics(freelancerId, metrics) {
  const id = toId(freelancerId);
  const metricsStore = readJson(FREELANCER_METRICS_KEY, {});
  const current = metricsStore[id] || {};

  const nextAvatar = isImageSource(metrics.avatar) ? metrics.avatar : undefined;

  metricsStore[id] = {
    ...current,
    ...metrics,
    ...(nextAvatar ? { avatar: nextAvatar } : {}),
  };

  writeJson(FREELANCER_METRICS_KEY, metricsStore);

  const userProfile = readJson('userProfile', {});
  const nextUserProfile = {
    ...userProfile,
    ...(metrics.name ? { name: metrics.name } : {}),
    ...(nextAvatar ? { avatar: nextAvatar, photo: nextAvatar, image: nextAvatar } : {}),
    ...(Number.isFinite(Number(metrics.hourlyRate)) ? { hourlyRate: Number(metrics.hourlyRate) } : {}),
  };
  writeJson('userProfile', nextUserProfile);

  if (nextAvatar) {
    localStorage.setItem('userPhoto', nextAvatar);
  }

  window.dispatchEvent(new Event(FREELANCER_METRICS_UPDATE_EVENT));
}

export function subscribeToFreelancerMetrics(callback) {
  const handleStorage = (event) => {
    const relevantKeys = [
      FREELANCER_RATINGS_KEY,
      FREELANCER_METRICS_KEY,
      FREELANCER_REVIEWS_KEY,
      'userProfile',
      'userPhoto',
    ];
    if (!event.key || relevantKeys.includes(event.key)) {
      callback();
    }
  };

  const handleCustom = () => callback();

  window.addEventListener('storage', handleStorage);
  window.addEventListener(FREELANCER_METRICS_UPDATE_EVENT, handleCustom);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(FREELANCER_METRICS_UPDATE_EVENT, handleCustom);
  };
}

export function appendRatingMessage({ freelancer, rating, note }) {
  const conversations = readJson(MESSAGING_STORAGE_KEY, []);
  if (!Array.isArray(conversations)) {
    return;
  }

  const timestamp = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const cleanNote = String(note || '').trim();
  const content = cleanNote
    ? `Rating submitted: ${rating}/5 stars\nFeedback: ${cleanNote}`
    : `Rating submitted: ${rating}/5 stars`;

  const newMessage = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    content,
    sender: 'me',
    senderRole: 'client',
    timestamp,
    type: 'system',
    isRating: true,
  };

  const nextId = conversations.length > 0 ? Math.max(...conversations.map((c) => Number(c.id) || 0)) + 1 : 1;
  const index = conversations.findIndex((conv) => conv.name === freelancer.name);

  if (index >= 0) {
    const existing = conversations[index];
    conversations[index] = {
      ...existing,
      avatar: existing.avatar || buildInitials(freelancer.name),
      avatarPhoto:
        existing.avatarPhoto ||
        (isImageSource(existing.avatar) ? existing.avatar : '') ||
        freelancer.avatar ||
        '/images/v3.png',
      messages: [...(Array.isArray(existing.messages) ? existing.messages : []), newMessage],
      lastMessage: content,
      timestamp,
      lastActiveAt: Date.now(),
    };
  } else {
    conversations.unshift({
      id: nextId,
      name: freelancer.name,
      avatar: buildInitials(freelancer.name),
      avatarPhoto: freelancer.avatar || '/images/v3.png',
      lastMessage: content,
      timestamp,
      unread: 0,
      online: false,
      userType: 'freelancer',
      lastActiveAt: Date.now(),
      messages: [newMessage],
    });
  }

  writeJson(MESSAGING_STORAGE_KEY, conversations);
  window.dispatchEvent(new Event(MESSAGING_UPDATE_EVENT));
}
