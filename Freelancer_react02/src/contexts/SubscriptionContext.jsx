import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const SubscriptionContext = createContext();

// ── helpers ───────────────────────────────────────────────────────────────────

function computeTimeRemaining(endDateStr) {
  if (!endDateStr) return null;
  const diff = new Date(endDateStr).getTime() - Date.now();
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return {
    totalMs: diff,
    days,
    hours,
    minutes,
    isExpiring: days <= 5 && days >= 0,
    isExpired: diff < 0,
  };
}

// ── Provider ──────────────────────────────────────────────────────────────────

export const SubscriptionProvider = ({ children }) => {
  const [subscription, setSubscription]   = useState(null);
  const [isActive, setIsActive]           = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [shouldNotify, setShouldNotify]   = useState(false);
  const [isLoading, setIsLoading]         = useState(true);

  // ── fetch from Django ─────────────────────────────────────────────────────
  const syncSubscriptionState = useCallback(async () => {
    if (!api.auth.isLoggedIn()) {
      setSubscription(null);
      setIsActive(false);
      setTimeRemaining(null);
      setIsLoading(false);
      return;
    }

    try {
      const data = await api.subscriptions.my();

      // Django returns { subscription: null } when no plan exists
      const sub = data?.subscription !== undefined ? data.subscription : data;

      setSubscription(sub);

      const active = sub?.is_valid ?? false;
      setIsActive(active);

      const remaining = computeTimeRemaining(sub?.end_date);
      setTimeRemaining(remaining);

      // Notify if expiring within 5 days
      setShouldNotify(active && (remaining?.isExpiring ?? false));
    } catch {
      setSubscription(null);
      setIsActive(false);
      setTimeRemaining(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── on mount + every 60 s ─────────────────────────────────────────────────
  useEffect(() => {
    setIsLoading(true);
    syncSubscriptionState();

    const interval = setInterval(syncSubscriptionState, 60_000);
    return () => clearInterval(interval);
  }, [syncSubscriptionState]);

  // ── activate / renew ──────────────────────────────────────────────────────
  const activateSubscription = useCallback(
    async (planType, durationMonths = 1) => {
      const result = await api.subscriptions.subscribe({
        plan_type: planType,
        duration_months: durationMonths,
      });
      await syncSubscriptionState();
      return result;
    },
    [syncSubscriptionState],
  );

  // renewSubscription is the same call — Django replaces the old one
  const renewSubscription = activateSubscription;

  // ── notification helpers (kept for SubscriptionGuard compatibility) ───────
  const dismissNotification = useCallback(() => {
    setShouldNotify(false);
  }, []);

  const notifyExpirationNotification = useCallback(() => {
    setShouldNotify(false);
  }, []);

  // ── subscription history (from plan field on subscription object) ─────────
  const getHistory = useCallback(() => {
    // The Django API doesn't expose a history list yet —
    // return a single-item array so components don't crash
    if (!subscription) return [];
    return [subscription];
  }, [subscription]);

  // ── context value — same shape as the old localStorage version ───────────
  const value = {
    subscription,
    isActive,
    timeRemaining,
    shouldNotify,
    isLoading,
    activateSubscription,
    renewSubscription,
    dismissNotification,
    notifyExpirationNotification,
    getHistory,
    // expose raw sync so pages can manually refresh
    refresh: syncSubscriptionState,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used inside SubscriptionProvider');
  }
  return context;
};