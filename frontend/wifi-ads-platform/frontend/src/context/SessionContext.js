"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { sessionService } from "@/services/sessionService";

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existing = sessionService.getSession();
    setSession(existing);
    setLoading(false);
  }, []);

  const startSession = (hours) => {
    const next = sessionService.createSession(hours);
    setSession(next);
    return next;
  };

  const clearSession = () => {
    sessionService.clearSession();
    setSession(null);
  };

  const value = useMemo(
    () => ({ session, loading, startSession, clearSession }),
    [session, loading]
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSessionContext() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSessionContext must be used within a SessionProvider");
  }
  return ctx;
}
