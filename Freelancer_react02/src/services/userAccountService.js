const PLATFORM_USERS_KEY = 'platformUsers';
const PLATFORM_USERS_EVENT = 'platform-users-updated';
const PLATFORM_SESSION_EVENT = 'platform-session-updated';

function readUsers() {
  try {
    const raw = localStorage.getItem(PLATFORM_USERS_KEY) || '[]';
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(PLATFORM_USERS_KEY, JSON.stringify(users));
  window.dispatchEvent(new CustomEvent(PLATFORM_USERS_EVENT, { detail: users }));
}

function emitSessionUpdate() {
  window.dispatchEvent(new CustomEvent(PLATFORM_SESSION_EVENT));
}

function getTodayStamp() {
  return new Date().toISOString().split('T')[0];
}

export function normalizePlatformRole(role) {
  const normalized = String(role || '').toLowerCase();
  if (normalized === 'freelancer') return 'freelancer';
  if (normalized === 'admin') return 'admin';
  return 'client';
}

function buildUserId() {
  return `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getDefaultUserStatus(role) {
  return role === 'admin' ? 'Active' : 'Pending';
}

export const userAccountService = {
  getAllUsers() {
    return readUsers().sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  },

  getUserById(userId) {
    return readUsers().find((user) => user.id === userId) || null;
  },

  getUserByEmail(email) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    return readUsers().find((user) => String(user.email || '').trim().toLowerCase() === normalizedEmail) || null;
  },

  createUser({ name, email, password, role }) {
    const normalizedRole = normalizePlatformRole(role);
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const trimmedName = String(name || '').trim() || normalizedEmail.split('@')[0] || 'User';

    if (!normalizedEmail) {
      throw new Error('Email is required.');
    }

    if (this.getUserByEmail(normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const nextUser = {
      id: buildUserId(),
      name: trimmedName,
      email: normalizedEmail,
      password: String(password || ''),
      role: normalizedRole,
      status: getDefaultUserStatus(normalizedRole),
      verified: normalizedRole === 'admin',
      joinDate: getTodayStamp(),
      createdAt: new Date().toISOString(),
      projects: 0,
      totalEarned: 0,
      subscriptionValue: 0,
      subscriptionReceiptStatus: 'Not Submitted',
      latestReceiptRequestId: null,
    };

    const users = readUsers();
    users.unshift(nextUser);
    writeUsers(users);
    return nextUser;
  },

  updateUser(userId, updater) {
    let updatedUser = null;
    const users = readUsers().map((user) => {
      if (user.id !== userId) {
        return user;
      }

      updatedUser = typeof updater === 'function' ? updater(user) : { ...user, ...updater };
      return updatedUser;
    });

    writeUsers(users);
    return updatedUser;
  },

  deleteUser(userId) {
    writeUsers(readUsers().filter((user) => user.id !== userId));
  },

  findUserForLogin(email, password, expectedRole = null) {
    const account = this.getUserByEmail(email);
    if (!account) {
      return { user: null, error: 'No account found with this email.' };
    }

    if (expectedRole && normalizePlatformRole(account.role) !== normalizePlatformRole(expectedRole)) {
      return { user: null, error: `This account is registered as ${account.role}.` };
    }

    if (String(account.password || '') !== String(password || '')) {
      return { user: null, error: 'Incorrect password.' };
    }

    return { user: account, error: null };
  },

  persistSession(user) {
    if (!user) {
      return;
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: normalizePlatformRole(user.role),
      status: user.status,
      verified: !!user.verified,
    };

    localStorage.setItem('userId', safeUser.id);
    localStorage.setItem('userName', safeUser.name);
    localStorage.setItem('userEmail', safeUser.email);
    localStorage.setItem('userType', safeUser.role);
    localStorage.setItem('userProfile', JSON.stringify(safeUser));
    emitSessionUpdate();
  },

  persistTemporaryAdminSession(email) {
    const adminEmail = String(email || '').trim().toLowerCase() || 'admin@freely.app';
    const adminSession = {
      id: 'admin_demo',
      name: 'Administrator',
      email: adminEmail,
      role: 'admin',
      status: 'Active',
      verified: true,
    };

    this.persistSession(adminSession);
    return adminSession;
  },

  getCurrentUser() {
    const storedUserId = localStorage.getItem('userId');
    if (storedUserId) {
      const byId = this.getUserById(storedUserId);
      if (byId) {
        return byId;
      }
    }

    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      return this.getUserByEmail(storedEmail);
    }

    return null;
  },

  subscribe(callback) {
    const emit = () => callback(this.getAllUsers());
    emit();

    const handleUsersUpdate = () => emit();
    const handleStorage = (event) => {
      if (!event.key || event.key === PLATFORM_USERS_KEY) {
        emit();
      }
    };

    window.addEventListener(PLATFORM_USERS_EVENT, handleUsersUpdate);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(PLATFORM_USERS_EVENT, handleUsersUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  },
};

export const userAccountEvents = {
  usersUpdated: PLATFORM_USERS_EVENT,
  sessionUpdated: PLATFORM_SESSION_EVENT,
};
