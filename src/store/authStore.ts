import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthUser {
  name: string;
  email: string;
  isPremium: boolean;
}

interface AuthAccount extends AuthUser {
  password: string;
}

interface AuthStore {
  accounts: AuthAccount[];
  currentUser: AuthUser | null;
  login: (email: string, password: string) => string | null;
  signup: (name: string, email: string, password: string) => string | null;
  logout: () => void;
  activatePremium: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      accounts: [],
      currentUser: null,
      login: (email, password) => {
        const account = get().accounts.find(
          (item) => item.email.toLowerCase() === email.trim().toLowerCase()
        );
        if (!account) return "No account found for this email.";
        if (account.password !== password) return "Incorrect password.";
        set({
          currentUser: {
            name: account.name,
            email: account.email,
            isPremium: account.isPremium,
          },
        });
        return null;
      },
      signup: (name, email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (get().accounts.some((item) => item.email === normalizedEmail)) {
          return "An account already exists with this email.";
        }
        const account: AuthAccount = {
          name: name.trim(),
          email: normalizedEmail,
          password,
          isPremium: false,
        };
        set((state) => ({
          accounts: [...state.accounts, account],
          currentUser: {
            name: account.name,
            email: account.email,
            isPremium: false,
          },
        }));
        return null;
      },
      logout: () => set({ currentUser: null }),
      activatePremium: () =>
        set((state) => {
          if (!state.currentUser) return state;
          const currentUser = { ...state.currentUser, isPremium: true };
          return {
            currentUser,
            accounts: state.accounts.map((account) =>
              account.email === currentUser.email
                ? { ...account, isPremium: true }
                : account
            ),
          };
        }),
    }),
    { name: "spotify-clone-auth" }
  )
);
