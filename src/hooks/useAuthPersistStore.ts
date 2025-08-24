import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AuthPersistData {
  accessToken: string;
  refreshToken: string;
  isAuthenticated: boolean;
  isReady: boolean;
}

interface AuthPersistStore extends AuthPersistData {
  setAccessToken: (token: string) => void;
  setRefreshToken: (token: string) => void;
  setAuthenticated: (isAuth: boolean) => void;
  setReady: (ready: boolean) => void;
  logout: () => void;
}

const authPersistStore: AuthPersistData = {
  accessToken: "",
  refreshToken: "",
  isAuthenticated: false,
  isReady: false,
};

const isClient = typeof window !== "undefined";

const fallbackStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useAuthPersistStore = create(
  persist<AuthPersistStore>(
    (set) => ({
      ...authPersistStore,
      setAccessToken: (token: string) => set({ accessToken: token }),
      setRefreshToken: (token: string) => set({ refreshToken: token }),
      setAuthenticated: (isAuth: boolean) => set({ isAuthenticated: isAuth }),
      setReady: (ready: boolean) => set({ isReady: ready }),
      logout: () => set(authPersistStore),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() =>
        isClient ? localStorage : fallbackStorage
      ),
      onRehydrateStorage: () => (state) => {
        state?.setReady(true);
      },
    }
  )
);
