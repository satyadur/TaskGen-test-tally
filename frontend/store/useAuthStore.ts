import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";
};

type AuthStore = {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAdmin: () => boolean;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: Cookies.get("token") || null,

     
      login: (user, token) => {
        Cookies.set("token", token, {
          expires: 7,
          secure: true,
          sameSite: "strict",
        });
        set({ user, token });
      },

      logout: () => {
        Cookies.remove("token");
        set({ user: null, token: null });

        window.location.href = "/login";
      },

      isAdmin: () => get().user?.role === "admin",
    }),
    {
      name: "auth-storage", 
      partialize: (state) => ({ user: state.user }),
    }
  )
);
