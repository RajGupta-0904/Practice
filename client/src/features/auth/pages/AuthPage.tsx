import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignPassword, setShowSignPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const signStrength = useMemo(() => {
    const p = signupForm.password;
    let score = 0;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return score;
  }, [signupForm.password]);

  const strengthLabel = ["Weak", "Fair", "Good", "Strong", "Excellent"][signStrength];
  const goto = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 20,
        background:
          "linear-gradient(135deg, #f8f1e7 0%, #efe3d1 45%, #e6d6bf 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "min(940px, 95vw)",
          minHeight: 540,
          borderRadius: 28,
          overflow: "hidden",
          border: "1px solid var(--surface-border)",
          background: "linear-gradient(145deg, rgba(10,18,44,0.82), rgba(8,26,62,0.72))",
          backdropFilter: "blur(10px)",
          boxShadow: "0 24px 50px rgba(0,0,0,0.45)",
          display: "grid",
          gridTemplateColumns: "1.15fr 1fr",
        }}
      >
        <div
          style={{
            padding: "38px 30px",
            borderRight: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background:
              "linear-gradient(160deg, rgba(22,38,88,0.65) 0%, rgba(11,19,48,0.38) 55%, rgba(10,24,58,0.62) 100%)",
          }}
        >
          <div>
            <p style={{ color: "var(--text-muted)", marginBottom: 10, fontSize: 14 }}>
              Welcome back
            </p>
            <h1
              style={{
                color: "var(--text-primary)",
                fontSize: "clamp(28px, 3vw, 42px)",
                lineHeight: 1.1,
                fontWeight: 800,
                marginBottom: 14,
              }}
            >
              Modern Login & Signup
            </h1>
            <p style={{ color: "var(--text-muted)", maxWidth: 420 }}>
              Role-based portal with a sleek animated authentication experience.
            </p>
          </div>

          <div
            style={{
              display: "inline-flex",
              padding: 6,
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              gap: 6,
              width: "fit-content",
            }}
          >
            <button
              onClick={() => setMode("login")}
              style={{
                border: 0,
                borderRadius: 999,
                padding: "10px 18px",
                cursor: "pointer",
                color: mode === "login" ? "#0b1531" : "#fff",
                background: mode === "login" ? "#cde3ff" : "transparent",
                fontWeight: 700,
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              style={{
                border: 0,
                borderRadius: 999,
                padding: "10px 18px",
                cursor: "pointer",
                color: mode === "signup" ? "#0b1531" : "#fff",
                background: mode === "signup" ? "#cde3ff" : "transparent",
                fontWeight: 700,
              }}
            >
              Sign Up
            </button>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            padding: 28,
            display: "grid",
            placeItems: "center",
            background:
              "linear-gradient(170deg, rgba(6,16,40,0.88) 0%, rgba(8,28,68,0.62) 100%)",
          }}
        >
          <motion.div
            aria-hidden
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              inset: 14,
              borderRadius: 18,
              border: "1px solid rgba(184,214,255,0.22)",
              boxShadow: "inset 0 0 30px rgba(155,231,239,0.1)",
              pointerEvents: "none",
            }}
          />
          <AnimatePresence mode="wait">
            {mode === "login" ? (
              <LoginForm
                email={loginForm.email}
                password={loginForm.password}
                showPassword={showLoginPassword}
                role={role}
                onEmailChange={(email) => setLoginForm((p) => ({ ...p, email }))}
                onPasswordChange={(password) => setLoginForm((p) => ({ ...p, password }))}
                onTogglePassword={() => setShowLoginPassword((s) => !s)}
                onRoleChange={setRole}
                onGoDashboard={() => goto("/dashboard")}
              />
            ) : (
              <SignupForm
                name={signupForm.name}
                email={signupForm.email}
                password={signupForm.password}
                showPassword={showSignPassword}
                strength={signStrength}
                strengthLabel={strengthLabel}
                onNameChange={(name) => setSignupForm((p) => ({ ...p, name }))}
                onEmailChange={(email) => setSignupForm((p) => ({ ...p, email }))}
                onPasswordChange={(password) => setSignupForm((p) => ({ ...p, password }))}
                onTogglePassword={() => setShowSignPassword((s) => !s)}
                onGoDashboard={() => goto("/dashboard")}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

