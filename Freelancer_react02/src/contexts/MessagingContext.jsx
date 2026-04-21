import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const MessagingContext = createContext(undefined);
const ONLINE_WINDOW_MS = 2 * 60 * 1000;
const MESSAGING_STORAGE_KEY = 'freely-shared-conversations-v1';
const MESSAGING_UPDATE_EVENT = 'freely-shared-conversations-updated';
const DEFAULT_ROLE = 'client';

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

function getDefaultAvatarPhoto(userType = 'freelancer') {
  return userType === 'client' ? '/images/v2.png' : '/images/v3.png';
}

function formatRelativeLastSeen(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return 'Offline';
  }

  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));

  if (minutes < 1) return 'Last seen just now';
  if (minutes < 60) return `Last seen ${minutes}m ago`;
  return `Last seen ${hours}h ago`;
}

function normalizeRole(role = DEFAULT_ROLE) {
  return role === 'freelancer' ? 'freelancer' : 'client';
}

function getOtherRole(role = DEFAULT_ROLE) {
  return normalizeRole(role) === 'freelancer' ? 'client' : 'freelancer';
}

function normalizeUnreadByRole(unreadByRole, legacyUnread = 0, currentRole = DEFAULT_ROLE) {
  if (unreadByRole && typeof unreadByRole === 'object') {
    return {
      client: Number(unreadByRole.client) || 0,
      freelancer: Number(unreadByRole.freelancer) || 0,
    };
  }

  const role = normalizeRole(currentRole);
  return {
    client: role === 'client' ? Number(legacyUnread) || 0 : 0,
    freelancer: role === 'freelancer' ? Number(legacyUnread) || 0 : 0,
  };
}

function withConversationMetadata(conversation, currentRole = DEFAULT_ROLE, now = Date.now()) {
  const role = normalizeRole(currentRole);
  const unreadByRole = normalizeUnreadByRole(conversation?.unreadByRole, conversation?.unread, role);
  const fallbackAge = conversation.online
    ? Math.floor(Math.random() * (ONLINE_WINDOW_MS - 20000))
    : ONLINE_WINDOW_MS + Math.floor(Math.random() * (60 * 60 * 1000));

  const lastActiveAt = conversation.lastActiveAt || now - fallbackAge;
  const online = now - lastActiveAt < ONLINE_WINDOW_MS;

  return {
    ...conversation,
    lastActiveAt,
    online,
    presenceLabel: online ? 'Online' : formatRelativeLastSeen(lastActiveAt),
    unreadByRole,
    unread: unreadByRole[role] || 0,
  };
}

const initialConversations = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: 'SJ',
    avatarPhoto: '/images/v3.png',
    lastMessage: 'Sure, I can start working on that next week.',
    timestamp: '10:30 AM',
    unread: 2,
    online: true,
    userType: 'freelancer',
    messages: [
      { id: 1, content: 'Hi! Thanks for reaching out about the e-commerce project.', sender: 'other', timestamp: '10:15 AM' },
      { id: 2, content: 'Hi Sarah! Yes, I would like to discuss the project timeline and requirements.', sender: 'me', timestamp: '10:20 AM' },
      { id: 3, content: 'Great! I have some availability next week. When would work best for you?', sender: 'other', timestamp: '10:25 AM' },
      { id: 4, content: 'Sure, I can start working on that next week.', sender: 'other', timestamp: '10:30 AM' },
    ],
  },
  {
    id: 2,
    name: 'John Doe',
    avatar: 'JD',
    avatarPhoto: '/images/v2.png',
    lastMessage: 'Looking forward to working with you!',
    timestamp: 'Yesterday',
    unread: 0,
    online: false,
    userType: 'client',
    messages: [
      { id: 1, content: 'Hi John! I saw your e-commerce project and I think I would be a great fit.', sender: 'me', timestamp: 'Yesterday 2:00 PM' },
      { id: 2, content: 'Great! Can you share some of your previous work?', sender: 'other', timestamp: 'Yesterday 2:15 PM' },
      { id: 3, content: "Absolutely! I've attached my portfolio. I've built similar platforms before.", sender: 'me', timestamp: 'Yesterday 2:30 PM' },
      { id: 4, content: 'Looking forward to working with you!', sender: 'other', timestamp: 'Yesterday 3:00 PM' },
    ],
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'ER',
    avatarPhoto: '/images/v4.png',
    lastMessage: 'The marketing campaign is ready for review!',
    timestamp: '2 days ago',
    unread: 1,
    online: true,
    userType: 'freelancer',
    messages: [
      { id: 1, content: 'Hi Emily! How is the marketing campaign coming along?', sender: 'me', timestamp: '2 days ago 9:00 AM' },
      { id: 2, content: 'The marketing campaign is ready for review!', sender: 'other', timestamp: '2 days ago 10:30 AM' },
    ],
  },
  {
    id: 4,
    name: 'Michael Chen',
    avatar: 'MC',
    avatarPhoto: '/images/v1.jpg',
    lastMessage: 'I have some questions about the design requirements.',
    timestamp: '3 days ago',
    unread: 0,
    online: false,
    userType: 'freelancer',
    messages: [
      { id: 1, content: 'Hi Michael! I loved your portfolio work.', sender: 'me', timestamp: '3 days ago 11:00 AM' },
      { id: 2, content: 'Thank you! I have some questions about the design requirements.', sender: 'other', timestamp: '3 days ago 11:30 AM' },
    ],
  },
];

function normalizeConversation(conv, fallbackIndex, currentRole = DEFAULT_ROLE) {
  const role = normalizeRole(currentRole);
  const userType = conv?.userType || 'freelancer';
  const avatarPhoto =
    conv?.avatarPhoto ||
    (isImageSource(conv?.avatar) ? conv.avatar : '') ||
    getDefaultAvatarPhoto(userType);
  const unreadByRole = normalizeUnreadByRole(conv?.unreadByRole, conv?.unread, role);

  const avatarLabel =
    !isImageSource(conv?.avatar) && conv?.avatar
      ? conv.avatar
      : (conv?.name || 'User')
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase())
          .join('') || 'US';

  return {
    ...conv,
    id: Number(conv?.id ?? fallbackIndex + 1),
    name: conv?.name || `Conversation ${fallbackIndex + 1}`,
    avatar: avatarLabel,
    avatarPhoto,
    messages: Array.isArray(conv?.messages) ? conv.messages : [],
    unreadByRole,
    unread: unreadByRole[role] || 0,
    timestamp: conv?.timestamp || 'recently',
    userType,
  };
}

function hydrateConversationList(conversations, currentRole = DEFAULT_ROLE, now = Date.now()) {
  return conversations.map((conversation, index) =>
    withConversationMetadata(normalizeConversation(conversation, index, currentRole), currentRole, now)
  );
}

function readConversationsFromStorage(currentRole = DEFAULT_ROLE) {
  try {
    const raw = localStorage.getItem(MESSAGING_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return hydrateConversationList(parsed, currentRole);
  } catch {
    return null;
  }
}

function getConversationSeed(currentRole = DEFAULT_ROLE) {
  const stored = readConversationsFromStorage(currentRole);
  return stored && stored.length ? stored : hydrateConversationList(initialConversations, currentRole);
}

function writeConversationsToStorage(conversations) {
  localStorage.setItem(MESSAGING_STORAGE_KEY, JSON.stringify(conversations));
  window.dispatchEvent(new Event(MESSAGING_UPDATE_EVENT));
}

export function getUnreadMessageCount(currentRole = DEFAULT_ROLE) {
  const role = normalizeRole(currentRole);
  return getConversationSeed(role).reduce((total, conversation) => {
    const unreadByRole = normalizeUnreadByRole(conversation?.unreadByRole, conversation?.unread, role);
    return total + (unreadByRole[role] || 0);
  }, 0);
}

export function subscribeToMessagingUpdates(callback) {
  const handleStorage = (event) => {
    if (!event.key || event.key === MESSAGING_STORAGE_KEY) {
      callback();
    }
  };
  const handleFocus = () => callback();
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      callback();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(MESSAGING_UPDATE_EVENT, callback);
  window.addEventListener('focus', handleFocus);
  document.addEventListener('visibilitychange', handleVisibility);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(MESSAGING_UPDATE_EVENT, callback);
    window.removeEventListener('focus', handleFocus);
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}

export function MessagingProvider({ children, onNewMessage, currentRole = DEFAULT_ROLE }) {
  const role = normalizeRole(currentRole);
  const [conversations, setConversations] = useState(() => {
    const seeded = getConversationSeed(role);
    writeConversationsToStorage(seeded);
    return seeded;
  });

  const conversationsRef = useRef([]);

  useEffect(() => {
    conversationsRef.current = conversations;
  }, [conversations]);

  const initialSyncDone = useRef(false);

  const normalizeConversationList = useCallback(
    (list, now = Date.now()) => hydrateConversationList(list, role, now),
    [role]
  );

  const commitConversations = useCallback(
    (updater) => {
      setConversations((prev) => {
        const updated = updater(prev);
        const next = normalizeConversationList(updated);
        writeConversationsToStorage(next);
        return next;
      });
    },
    [normalizeConversationList]
  );

  useEffect(() => {
    const syncFromStorage = () => {
      const stored = readConversationsFromStorage(role);
      if (stored && stored.length) {
        const withPresenceData = normalizeConversationList(stored);

        if (initialSyncDone.current && onNewMessage) {
          const previousConversations = conversationsRef.current;

          withPresenceData.forEach((newConversation) => {
            const oldConversation = previousConversations.find((conversation) => conversation.id === newConversation.id);
            const oldMessageCount = oldConversation ? oldConversation.messages.length : 0;

            if (newConversation.messages.length > oldMessageCount) {
              const incomingMessages = newConversation.messages.slice(oldMessageCount);
              incomingMessages.forEach((message) => {
                const senderRole =
                  message.senderRole ||
                  (message.sender === 'other' ? getOtherRole(role) : role);

                if (senderRole !== role) {
                  onNewMessage({
                    conversationId: newConversation.id,
                    senderName: newConversation.name,
                    message: message.content,
                  });
                }
              });
            }
          });
        }

        initialSyncDone.current = true;
        setConversations(withPresenceData);
      }
    };

    const unsubscribe = subscribeToMessagingUpdates(syncFromStorage);
    return unsubscribe;
  }, [normalizeConversationList, onNewMessage, role]);

  useEffect(() => {
    const refreshPresence = () => {
      commitConversations((prev) => prev.map((conversation) => conversation));
    };

    const presenceInterval = window.setInterval(refreshPresence, 15000);
    const simulationInterval = window.setInterval(() => {
      commitConversations((prev) =>
        prev.map((conversation) =>
          Math.random() < 0.2
            ? { ...conversation, lastActiveAt: Date.now() }
            : conversation
        )
      );
    }, 30000);

    const handleVisibility = () => {
      if (document.visibilityState !== 'hidden') {
        refreshPresence();
      }
    };

    window.addEventListener('focus', handleVisibility);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(presenceInterval);
      window.clearInterval(simulationInterval);
      window.removeEventListener('focus', handleVisibility);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [commitConversations]);

  const addMessage = useCallback(
    (conversationId, message) => {
      let updatedConversation = null;
      const senderRole =
        message.senderRole ||
        (message.sender === 'other' ? getOtherRole(role) : role);
      const recipientRole = getOtherRole(senderRole);

      commitConversations((prev) =>
        prev.map((conversation) => {
          if (conversation.id !== conversationId) {
            return conversation;
          }

          const newMessage = {
            ...message,
            id: message.id || Date.now() + Math.floor(Math.random() * 1000),
            senderRole,
          };

          const unreadByRole = normalizeUnreadByRole(
            conversation.unreadByRole,
            conversation.unread,
            role
          );
          const nextUnreadByRole = {
            ...unreadByRole,
            [recipientRole]: (unreadByRole[recipientRole] || 0) + 1,
          };

          const updated = {
            ...conversation,
            messages: [...conversation.messages, newMessage],
            lastMessage: message.content,
            timestamp: message.timestamp,
            unreadByRole: nextUnreadByRole,
            lastActiveAt: Date.now(),
          };

          updatedConversation = withConversationMetadata(updated, role);
          return updatedConversation;
        })
      );

      if (senderRole !== role && onNewMessage && updatedConversation) {
        onNewMessage({
          conversationId,
          senderName: updatedConversation.name,
          message: message.content,
        });
      }
    },
    [commitConversations, onNewMessage, role]
  );

  const markAsRead = useCallback(
    (conversationId) => {
      commitConversations((prev) =>
        prev.map((conversation) => {
          if (conversation.id !== conversationId) {
            return conversation;
          }

          const unreadByRole = normalizeUnreadByRole(
            conversation.unreadByRole,
            conversation.unread,
            role
          );

          return {
            ...conversation,
            unreadByRole: {
              ...unreadByRole,
              [role]: 0,
            },
          };
        })
      );
    },
    [commitConversations, role]
  );

  const deleteConversation = useCallback(
    (conversationId) => {
      commitConversations((prev) => prev.filter((conversation) => conversation.id !== conversationId));
    },
    [commitConversations]
  );

  const startConversation = useCallback(
    (freelancerInfo) => {
      const existingConversation = conversationsRef.current.find(
        (conversation) => conversation.name === freelancerInfo.name
      );
      if (existingConversation) {
        return existingConversation.id;
      }

      let createdId = null;
      commitConversations((prev) => {
        const nextId = prev.length > 0 ? Math.max(...prev.map((conversation) => conversation.id)) + 1 : 1;
        createdId = nextId;

        const newConversation = {
          id: nextId,
          name: freelancerInfo.name,
          avatar: !isImageSource(freelancerInfo.avatar)
            ? freelancerInfo.avatar
            : freelancerInfo.name
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase())
                .join('') || 'US',
          avatarPhoto:
            freelancerInfo.avatarPhoto ||
            (isImageSource(freelancerInfo.avatar) ? freelancerInfo.avatar : '') ||
            getDefaultAvatarPhoto(freelancerInfo.userType || 'freelancer'),
          lastMessage: 'Start a conversation',
          timestamp: 'Just now',
          unreadByRole: {
            client: 0,
            freelancer: 0,
          },
          lastActiveAt: Date.now(),
          userType: freelancerInfo.userType || 'freelancer',
          messages: [],
        };

        return [newConversation, ...prev];
      });

      return createdId;
    },
    [commitConversations]
  );

  return (
    <MessagingContext.Provider
      value={{
        conversations,
        addMessage,
        markAsRead,
        startConversation,
        deleteConversation,
      }}
    >
      {children}
    </MessagingContext.Provider>
  );
}

export function useMessaging() {
  const context = useContext(MessagingContext);
  if (context === undefined) {
    throw new Error('useMessaging must be used within a MessagingProvider');
  }
  return context;
}
