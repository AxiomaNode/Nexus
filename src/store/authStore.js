import { create } from "zustand";
import {
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "firebase/auth";
import { auth, googleProvider, hasFirebaseConfig } from "../firebase";

const getAuthErrorMessage = (error) => {
  const code = error?.code ? ` (${error.code})` : "";

  switch (error?.code) {
    case "auth/popup-closed-by-user":
      return `Google sign-in was closed before it finished.${code}`;
    case "auth/popup-blocked":
      return `The browser blocked the Google sign-in popup. Falling back to redirect did not finish.${code}`;
    case "auth/unauthorized-domain":
      return `This domain is not authorized in Firebase Auth. Add the exact current host in Firebase Console -> Authentication -> Settings -> Authorized domains.${code}`;
    case "auth/operation-not-allowed":
      return `Google sign-in is not enabled. Enable it in Firebase Console -> Authentication -> Sign-in method.${code}`;
    case "auth/network-request-failed":
      return `Firebase Auth could not reach the network. Check connection or try again.${code}`;
    default:
      return error?.message ? `${error.message}${code}` : "Google sign-in failed.";
  }
};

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
    try {
      googleProvider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      if (error?.code === "auth/popup-blocked") {
        try {
          await signInWithRedirect(auth, googleProvider);
        } catch (redirectError) {
          set({ error: getAuthErrorMessage(redirectError) });
        }
        return;
      }

      set({ error: getAuthErrorMessage(error) });
    }
  },

  finishRedirectLogin: async () => {
    if (!hasFirebaseConfig || !auth) return;

    try {
      await getRedirectResult(auth);
    } catch (error) {
      set({ error: getAuthErrorMessage(error) });
    }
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
