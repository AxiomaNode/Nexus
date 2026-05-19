import { create } from "zustand";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider, hasFirebaseConfig } from "../firebase";

export const useAuthStore = create((set) => ({
  user: null,
  ready: false,
  error: "",
  preview: false,

  setUser: (user) => set({ user }),
  setReady: (ready) => set({ ready }),
  clearError: () => set({ error: "" }),
  startPreview: () =>
    set({
      user: {
        uid: "preview-user",
        displayName: "Preview User",
        email: "preview@nexus.local",
      },
      ready: true,
      preview: true,
      error: "",
    }),

  login: async () => {
    if (!hasFirebaseConfig || !auth || !googleProvider) {
      set({
        error:
          "Firebase env vars are missing. Add them to .env locally and to Vercel before signing in.",
      });
      return;
    }

    set({ error: "" });
    await signInWithPopup(auth, googleProvider);
  },

  logout: async () => {
    const state = useAuthStore.getState();
    if (state.preview) {
      set({ user: null, preview: false });
      return;
    }

    if (!auth) return;

    await signOut(auth);
    set({ user: null });
  },
}));
