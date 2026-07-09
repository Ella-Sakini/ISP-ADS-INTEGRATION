import { STORAGE_KEYS } from "@/utils/constants";

function isBrowser() {
  return typeof window !== "undefined";
}

export const sessionService = {
  createSession(hours = 24) {
    const now = Date.now();
    const session = {
      startedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + hours * 60 * 60 * 1000).toISOString(),
      active: true,
    };
    if (isBrowser()) {
      sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
    }
    return session;
  },

  getSession() {
    if (!isBrowser()) return null;
    const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      const expired = new Date(parsed.expiresAt).getTime() < Date.now();
      return expired ? null : parsed;
    } catch {
      return null;
    }
  },

  clearSession() {
    if (isBrowser()) {
      sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  },
};
