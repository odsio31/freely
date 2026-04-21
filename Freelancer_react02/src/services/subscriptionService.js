import { normalizePlatformRole, userAccountService } from './userAccountService';

const CURRENT_SUBSCRIPTION_KEY = 'userSubscription';
const SUBSCRIPTION_CACHE_KEY = 'subscriptionCache';
const PLATFORM_SUBSCRIPTIONS_KEY = 'platformSubscriptions';
const PLATFORM_SUBSCRIPTION_HISTORY_KEY = 'platformSubscriptionHistory';
const PLATFORM_SUBSCRIPTIONS_EVENT = 'platform-subscriptions-updated';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function emitSubscriptionsUpdated() {
  window.dispatchEvent(new CustomEvent(PLATFORM_SUBSCRIPTIONS_EVENT));
}

function getCurrentSessionUserId() {
  const storedUserId = localStorage.getItem('userId');
  if (storedUserId) {
    return storedUserId;
  }

  try {
    const profile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    return profile?.id || null;
  } catch {
    return null;
  }
}

function buildSubscriptionId() {
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function sortByNewest(entries) {
  return [...entries].sort((a, b) => {
    const dateA = new Date(a.startDate || a.renewedAt || a.createdAt || 0).getTime();
    const dateB = new Date(b.startDate || b.renewedAt || b.createdAt || 0).getTime();
    return dateB - dateA;
  });
}

function isSubscriptionStillActive(subscription) {
  if (!subscription || subscription.status !== 'active') {
    return false;
  }

  const expirationDate = new Date(subscription.expirationDate);
  return Date.now() < expirationDate.getTime();
}

function syncCurrentSubscriptionCache(userId = getCurrentSessionUserId()) {
  const subscription = subscriptionService.getSubscriptionForUser(userId);
  if (subscription) {
    writeJson(CURRENT_SUBSCRIPTION_KEY, subscription);
  } else {
    localStorage.removeItem(CURRENT_SUBSCRIPTION_KEY);
  }

  localStorage.removeItem(SUBSCRIPTION_CACHE_KEY);
  return subscription;
}

function syncUserSubscriptionState(userId, updater) {
  if (!userId) {
    return null;
  }

  return userAccountService.updateUser(userId, (user) => {
    if (!user) {
      return user;
    }

    const nextUser = typeof updater === 'function' ? updater(user) : { ...user, ...updater };
    return nextUser;
  });
}

function resolvePendingStatus(user) {
  if (!user) {
    return 'Pending';
  }

  if (user.status === 'Suspended') {
    return 'Suspended';
  }

  return normalizePlatformRole(user.role) === 'admin' ? 'Active' : 'Pending';
}

export const subscriptionService = {
  getAllSubscriptions() {
    return sortByNewest(readJson(PLATFORM_SUBSCRIPTIONS_KEY, []));
  },

  getAllSubscriptionHistory() {
    return sortByNewest(readJson(PLATFORM_SUBSCRIPTION_HISTORY_KEY, []));
  },

  getSubscriptionForUser(userId = getCurrentSessionUserId()) {
    if (!userId) {
      return null;
    }

    const subscription = this.getAllSubscriptions().find((entry) => entry.userId === userId) || null;
    if (subscription) {
      return subscription;
    }

    const current = readJson(CURRENT_SUBSCRIPTION_KEY, null);
    if (current && current.userId === userId) {
      return current;
    }

    return null;
  },

  getSubscription() {
    return this.getSubscriptionForUser(getCurrentSessionUserId());
  },

  isSubscriptionActiveForUser(userId = getCurrentSessionUserId()) {
    return isSubscriptionStillActive(this.getSubscriptionForUser(userId));
  },

  isSubscriptionActive() {
    return this.isSubscriptionActiveForUser(getCurrentSessionUserId());
  },

  createSubscription(userId, userType, amount = 3000, metadata = {}) {
    const now = new Date();
    const expirationDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const notificationDate = new Date(expirationDate.getTime() - 5 * 24 * 60 * 60 * 1000);
    const existingSubscription = this.getSubscriptionForUser(userId);
    const subscriptions = this.getAllSubscriptions().filter((entry) => entry.userId !== userId);
    const history = this.getAllSubscriptionHistory();

    if (existingSubscription) {
      history.unshift({
        ...existingSubscription,
        status: 'expired',
        renewedAt: now.toISOString(),
        recordType: 'history',
      });
      writeJson(PLATFORM_SUBSCRIPTION_HISTORY_KEY, history);
    }

    const subscription = {
      id: buildSubscriptionId(),
      userId,
      userType,
      userName: metadata.userName || '',
      userEmail: metadata.userEmail || '',
      receiptRequestId: metadata.receiptRequestId || null,
      status: 'active',
      amount,
      currency: 'DZD',
      startDate: now.toISOString(),
      expirationDate: expirationDate.toISOString(),
      notificationDate: notificationDate.toISOString(),
      notificationSent: false,
      autoRenew: false,
      createdAt: now.toISOString(),
    };

    subscriptions.unshift(subscription);
    writeJson(PLATFORM_SUBSCRIPTIONS_KEY, subscriptions);
    syncUserSubscriptionState(userId, (user) => ({
      ...user,
      status: user.status === 'Suspended' ? 'Suspended' : 'Active',
      verified: true,
      subscriptionValue: Number(amount) || 0,
    }));
    syncCurrentSubscriptionCache(userId);
    emitSubscriptionsUpdated();
    return subscription;
  },

  renewSubscription(userId, userType, amount = 3000, metadata = {}) {
    return this.createSubscription(userId, userType, amount, metadata);
  },

  shouldNotifyExpiration() {
    const subscription = this.getSubscription();
    if (!subscription || subscription.notificationSent || !this.isSubscriptionActive()) {
      return false;
    }

    return Date.now() >= new Date(subscription.notificationDate).getTime();
  },

  markNotificationSent() {
    const userId = getCurrentSessionUserId();
    if (!userId) {
      return;
    }

    const subscriptions = this.getAllSubscriptions().map((entry) =>
      entry.userId === userId ? { ...entry, notificationSent: true } : entry
    );
    writeJson(PLATFORM_SUBSCRIPTIONS_KEY, subscriptions);
    syncCurrentSubscriptionCache(userId);
    emitSubscriptionsUpdated();
  },

  getTimeRemaining() {
    const subscription = this.getSubscription();
    if (!subscription) {
      return null;
    }

    const expirationDate = new Date(subscription.expirationDate);
    const timeRemaining = expirationDate.getTime() - Date.now();
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));

    return {
      totalMs: timeRemaining,
      days,
      hours,
      minutes,
      isExpiring: days <= 5 && days >= 0,
      isExpired: days < 0,
    };
  },

  deactivateSubscription(userId = getCurrentSessionUserId()) {
    const subscriptions = this.getAllSubscriptions().map((entry) =>
      entry.userId === userId ? { ...entry, status: 'expired' } : entry
    );

    writeJson(PLATFORM_SUBSCRIPTIONS_KEY, subscriptions);
    syncUserSubscriptionState(userId, (user) => ({
      ...user,
      status: resolvePendingStatus(user),
    }));
    syncCurrentSubscriptionCache(userId);
    emitSubscriptionsUpdated();
  },

  refreshAllSubscriptionsStatus() {
    const subscriptions = this.getAllSubscriptions();
    let hasChanged = false;
    const expiredUserIds = new Set();

    const nextSubscriptions = subscriptions.map((entry) => {
      if (entry.status === 'active' && !isSubscriptionStillActive(entry)) {
        hasChanged = true;
        expiredUserIds.add(entry.userId);
        return { ...entry, status: 'expired' };
      }

      return entry;
    });

    if (!hasChanged) {
      return subscriptions;
    }

    writeJson(PLATFORM_SUBSCRIPTIONS_KEY, nextSubscriptions);
    expiredUserIds.forEach((userId) => {
      syncUserSubscriptionState(userId, (user) => ({
        ...user,
        status: resolvePendingStatus(user),
      }));
    });
    syncCurrentSubscriptionCache(getCurrentSessionUserId());
    emitSubscriptionsUpdated();
    return nextSubscriptions;
  },

  checkAndUpdateSubscriptionStatus() {
    this.refreshAllSubscriptionsStatus();
    const subscription = this.getSubscription();
    if (!subscription) {
      return null;
    }

    if (!isSubscriptionStillActive(subscription) && subscription.status === 'active') {
      this.deactivateSubscription(subscription.userId);
      return { status: 'expired', needsReactivation: true };
    }

    if (this.shouldNotifyExpiration()) {
      return { status: 'active', shouldNotify: true };
    }

    return { status: subscription.status };
  },

  getSubscriptionHistory(userId = getCurrentSessionUserId()) {
    return this.getAllSubscriptionHistory().filter((entry) => !userId || entry.userId === userId);
  },

  syncCurrentUserSubscription(userId = getCurrentSessionUserId()) {
    return syncCurrentSubscriptionCache(userId);
  },

  clearSubscription() {
    localStorage.removeItem(CURRENT_SUBSCRIPTION_KEY);
    localStorage.removeItem(SUBSCRIPTION_CACHE_KEY);
    emitSubscriptionsUpdated();
  },

  removeUserSubscriptions(userId) {
    if (!userId) {
      return;
    }

    const nextSubscriptions = this.getAllSubscriptions().filter((entry) => entry.userId !== userId);
    const nextHistory = this.getAllSubscriptionHistory().filter((entry) => entry.userId !== userId);
    writeJson(PLATFORM_SUBSCRIPTIONS_KEY, nextSubscriptions);
    writeJson(PLATFORM_SUBSCRIPTION_HISTORY_KEY, nextHistory);

    if (getCurrentSessionUserId() === userId) {
      this.clearSubscription();
      return;
    }

    emitSubscriptionsUpdated();
  },

  subscribe(callback) {
    const emit = () => callback(this.getAllSubscriptions());
    emit();

    const handleUpdate = () => emit();
    const handleStorage = (event) => {
      if (!event.key || [PLATFORM_SUBSCRIPTIONS_KEY, PLATFORM_SUBSCRIPTION_HISTORY_KEY, CURRENT_SUBSCRIPTION_KEY].includes(event.key)) {
        emit();
      }
    };

    window.addEventListener(PLATFORM_SUBSCRIPTIONS_EVENT, handleUpdate);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(PLATFORM_SUBSCRIPTIONS_EVENT, handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  },
};

export const subscriptionEvents = {
  updated: PLATFORM_SUBSCRIPTIONS_EVENT,
};
