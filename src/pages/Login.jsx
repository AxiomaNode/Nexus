import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { firebaseConfig, hasFirebaseConfig } from "../firebase";

const envFields = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_STORAGE_BUCKET",
  "VITE_FIREBASE_MESSAGING_SENDER_ID",
  "VITE_FIREBASE_APP_ID",
  "VITE_FIREBASE_MEASUREMENT_ID",
];

export default function Login() {
  const user = useAuthStore((state) => state.user);
  const error = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const startPreview = useAuthStore((state) => state.startPreview);
  const currentHost = window.location.hostname;

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <p className="eyebrow">Private tracker</p>
        <h1>Brother Hub</h1>
        <p>
          A focused daily system for school, Muay Thai, Axioma, food habits,
          notes, todos, and honest self-review.
        </p>

        <button type="button" onClick={login} disabled={!hasFirebaseConfig}>
          Continue with Google
        </button>

        {!hasFirebaseConfig ? (
          <div className="env-box">
            <strong>Firebase env vars are not set yet.</strong>
            <p>Add these to `.env` locally and to Vercel Environment Variables:</p>
            <ul>
              {envFields.map((field) => (
                <li key={field}>{field}=</li>
              ))}
            </ul>
            <button type="button" className="ghost" onClick={startPreview}>
              Preview without saving
            </button>
          </div>
        ) : null}

        {error ? <p className="form-error">{error}</p> : null}

        <div className="env-box">
          <strong>Auth check</strong>
          <ul>
            <li>Current authorized-domain value: {currentHost}</li>
            <li>Firebase authDomain: {firebaseConfig.authDomain || "missing"}</li>
            <li>Google provider must be enabled in Firebase Authentication.</li>
            <li>If this is Vercel, add this exact value to Authorized domains and redeploy after env changes.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
