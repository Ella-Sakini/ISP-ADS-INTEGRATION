"use client";

import { apiClient } from "@/services/apiClient";

const MAC_STORAGE_KEY = "zuree_device_mac";
const USER_STORAGE_KEY = "zuree_user";

function isBrowser() {
  return typeof window !== "undefined";
}

// Omada's captive-portal redirect appends the client's MAC address as a
// query param — the exact key varies by firmware, so a few are checked.
// Falls back to a stable per-browser ID for local dev without a router.
function resolveMacAddress() {
  if (!isBrowser()) return null;

  const params = new URLSearchParams(window.location.search);
  const fromUrl =
    params.get("clientMac") || params.get("client_mac") || params.get("mac");

  if (fromUrl) {
    localStorage.setItem(MAC_STORAGE_KEY, fromUrl);
    return fromUrl;
  }

  const stored = localStorage.getItem(MAC_STORAGE_KEY);
  if (stored) return stored;

  const fallback = `dev-${Math.random().toString(16).slice(2, 10)}`;
  localStorage.setItem(MAC_STORAGE_KEY, fallback);
  return fallback;
}

export const authService = {
  // Silently identifies (or creates) the user from their device — no
  // login form. Called once, high in the tree, before any page needs a userId.
  async ensureDeviceUser() {
    if (!isBrowser()) return null;

    const cached = localStorage.getItem(USER_STORAGE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }

    const macAddress = resolveMacAddress();
    const params = new URLSearchParams(window.location.search);

    const response = await apiClient.post("/api/auth/device-connect", {
      clientMac: macAddress,
      apMac: params.get("gatewayMac") || params.get("apMac") || "unknown-router",
      ssid: params.get("ssidName") || navigator.userAgent.slice(0, 60),
      vlanId: params.get("vlanId") ? Number(params.get("vlanId")) : null,
    });

    const user = {
      userId: response.userId,
      deviceId: response.deviceId,
      availableMinutes: response.remainingMinutes ?? 0,
    };

    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  getCachedUser() {
    if (!isBrowser()) return null;
    const cached = localStorage.getItem(USER_STORAGE_KEY);
    return cached ? JSON.parse(cached) : null;
  },

  updateCachedMinutes(availableMinutes) {
    if (!isBrowser()) return;
    const current = authService.getCachedUser();
    if (!current) return;
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({ ...current, availableMinutes })
    );
  },
};
