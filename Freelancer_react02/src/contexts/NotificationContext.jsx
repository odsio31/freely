import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import api from '../services/api';
import { PUBLICATION_COMMENT_EVENT } from '../services/projectPublicationService';
import { FREELANCER_REVIEW_EVENT } from '../services/freelancerRatingService';

const NotificationContext = createContext();

// ── shape normalizer ──────────────────────────────────────────────────────────
// Django returns: { id, type, title, message, is_read, extra_data, created_at }
// App expects:   { id, type, title, message, read,     createdAt,  timestamp   }
function normalizeNotification(n) {
  const date = n.created_at ? new Date(n.created_at) : new Date();
  return {
    ...n,
    read: n.is_read ?? n.read ?? false,
    createdAt: n.created_at ?? n.createdAt ?? date.toISOString(),
    timestamp: date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
    type: n.type || 'message',
  };
}

// ── Provider ──────────────────────────────────────────────────────────────────
export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const audioRef = useRef(null);

  // ── notification sound (unchanged from original) ──────────────────────────
  useEffect(() => {
    const createNotificationSound = () => {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const playTone = (frequency, startTime, duration, peakGain = 0.25) => {
        const oscillator = audioContext.createOscillator();
        const gainNode   = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, startTime);
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      };
      const t = audioContext.currentTime;
      playTone(880, t,        0.35, 0.22);
      playTone(660, t + 0.18, 0.45, 0.18);
    };
    audioRef.current = createNotificationSound;
  }, []);

  const playNotificationSound = useCallback(() => {
    try { audioRef.current?.(); } catch (e) { console.log('Sound error:', e); }
  }, []);

  // ── fetch from Django ─────────────────────────────────────────────────────
  const fetchNotifications = useCallback(async () => {
    if (!api.auth.isLoggedIn()) return;
    try {
      const data = await api.notifications.list();
      const list = Array.isArray(data) ? data : (data.results ?? []);
      setNotifications(list.map(normalizeNotification));
    } catch {
      // keep existing state on network error
    }
  }, []);

  // poll on mount + every 30 s
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30_000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  // ── addNotification — for local events (comments, reviews, subscription) ──
  // These are client-side only; they don't go to Django.
  const addNotification = useCallback((notification) => {
    const date = new Date();
    const newNotification = {
      ...notification,
      id: `local_${Date.now()}`,
      read: false,
      createdAt: date.toISOString(),
      timestamp: date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
      type: notification.type || 'message',
    };
    setNotifications(prev => [newNotification, ...prev]);
    playNotificationSound();
  }, [playNotificationSound]);

  // ── markAsRead — calls Django then updates local state ────────────────────
  const markAsRead = useCallback(async (id) => {
    // Optimistic update first
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    // If it's a real Django ID (number), sync to backend
    if (typeof id === 'number' || (typeof id === 'string' && !id.startsWith('local_'))) {
      try { await api.notifications.markRead(id); } catch { /* ignore */ }
    }
  }, []);

  // ── markAllAsRead — calls Django then updates local state ─────────────────
  const markAllAsRead = useCallback(async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    try { await api.notifications.markAllRead(); } catch { /* ignore */ }
  }, []);

  // ── removeNotification — local only ──────────────────────────────────────
  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // ── custom event listeners (unchanged from original) ─────────────────────
  useEffect(() => {
    const handlePublicationComment = (event) => {
      const detail      = event?.detail || {};
      const comment     = detail?.comment || {};
      const projectTitle = detail?.projectTitle || 'a project';
      const authorName  = comment?.author || 'A user';
      const isFreelancerComment = Boolean(comment?.isFreelancer);

      addNotification({
        title: isFreelancerComment
          ? `New comment on ${projectTitle}`
          : 'Reply added to project discussion',
        message: isFreelancerComment
          ? `${authorName} commented on ${projectTitle}.`
          : `${authorName} replied in ${projectTitle}.`,
        type: 'comment',
      });
    };

    const handleFreelancerReview = (event) => {
      const detail       = event?.detail || {};
      const review       = detail?.review || {};
      const stars        = Number(review?.rating || 0);
      const projectTitle = review?.projectTitle || 'Freelancer profile';
      const authorName   = review?.author || 'Client';

      addNotification({
        title: 'New freelancer review submitted',
        message: `${authorName} left ${stars}/5 stars on ${projectTitle}.`,
        type: 'review',
      });
    };

    window.addEventListener(PUBLICATION_COMMENT_EVENT, handlePublicationComment);
    window.addEventListener(FREELANCER_REVIEW_EVENT,   handleFreelancerReview);

    return () => {
      window.removeEventListener(PUBLICATION_COMMENT_EVENT, handlePublicationComment);
      window.removeEventListener(FREELANCER_REVIEW_EVENT,   handleFreelancerReview);
    };
  }, [addNotification]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
      unreadCount,
      refresh: fetchNotifications,
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};