import { ReactNode, useMemo, useState } from "react";

import { api, tokenStore } from "../api/client";
import { AuthPayload, User } from "../types";
import { AuthContext, AuthContextValue } from "./AuthState";

function readStoredUser(): User | null {
  const raw = localStorage.getItem("authUser");
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    tokenStore.clear();
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser);

  const persistAuth = (payload: AuthPayload) => {
    tokenStore.set(payload.access, payload.refresh);
    localStorage.setItem("authUser", JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user && tokenStore.getAccess()),
      isAdmin: user?.role === "admin",
      login: async (email, password) => {
        const response = await api.post<AuthPayload>("/auth/login/", { email, password });
        persistAuth(response.data);
      },
      register: async (email, password, password2) => {
        const response = await api.post<AuthPayload>("/auth/register/", { email, password, password2 });
        persistAuth(response.data);
      },
      logout: async () => {
        const refresh = tokenStore.getRefresh();
        try {
          if (refresh) {
            await api.post("/auth/logout/", { refresh });
          }
        } finally {
          tokenStore.clear();
          setUser(null);
        }
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
