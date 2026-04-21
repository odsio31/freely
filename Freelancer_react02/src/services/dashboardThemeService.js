const DASHBOARD_THEME_KEY = 'dashboard-theme';
const DASHBOARD_THEME_EVENT = 'dashboard-theme-updated';
const DASHBOARD_THEME_SCOPES = {
  shared: 'shared',
  client: 'client',
  freelancer: 'freelancer',
  admin: 'admin',
};

function resolveThemeScope(scope) {
  if (!scope || typeof scope !== 'string') {
    return DASHBOARD_THEME_SCOPES.shared;
  }

  const normalized = scope.trim().toLowerCase();
  if (Object.values(DASHBOARD_THEME_SCOPES).includes(normalized)) {
    return normalized;
  }

  return DASHBOARD_THEME_SCOPES.shared;
}

function getThemeStorageKey(scope) {
  const resolvedScope = resolveThemeScope(scope);
  return resolvedScope === DASHBOARD_THEME_SCOPES.shared
    ? DASHBOARD_THEME_KEY
    : `${DASHBOARD_THEME_KEY}-${resolvedScope}`;
}

function normalizeTheme(value) {
  return value === 'dark' ? 'dark' : 'light';
}

export function getDashboardTheme(scope = DASHBOARD_THEME_SCOPES.shared) {
  try {
    return normalizeTheme(localStorage.getItem(getThemeStorageKey(scope)));
  } catch {
    return 'light';
  }
}

export function setDashboardTheme(theme, scope = DASHBOARD_THEME_SCOPES.shared) {
  const normalized = normalizeTheme(theme);
  const storageKey = getThemeStorageKey(scope);
  localStorage.setItem(storageKey, normalized);
  window.dispatchEvent(
    new CustomEvent(DASHBOARD_THEME_EVENT, {
      detail: { scope: resolveThemeScope(scope), key: storageKey },
    })
  );
  return normalized;
}

export function toggleDashboardTheme(scope = DASHBOARD_THEME_SCOPES.shared) {
  const next = getDashboardTheme(scope) === 'dark' ? 'light' : 'dark';
  return setDashboardTheme(next, scope);
}

export function subscribeDashboardTheme(callback, scope = DASHBOARD_THEME_SCOPES.shared) {
  const resolvedScope = resolveThemeScope(scope);
  const storageKey = getThemeStorageKey(resolvedScope);

  const handleStorage = (event) => {
    if (!event.key || event.key === storageKey) {
      callback(getDashboardTheme(resolvedScope));
    }
  };

  const handleCustom = (event) => {
    if (!event?.detail || event.detail.scope === resolvedScope) {
      callback(getDashboardTheme(resolvedScope));
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(DASHBOARD_THEME_EVENT, handleCustom);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(DASHBOARD_THEME_EVENT, handleCustom);
  };
}
