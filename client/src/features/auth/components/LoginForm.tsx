import { motion } from "framer-motion";
import AuthInput from "./AuthInput";

type LoginFormProps = {
  email: string;
  password: string;
  showPassword: boolean;
  role: "user" | "admin";
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onRoleChange: (role: "user" | "admin") => void;
  onGoDashboard: () => void;
};

export default function LoginForm({
  email,
  password,
  showPassword,
  role,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onRoleChange,
  onGoDashboard,
}: LoginFormProps) {
  return (
    <motion.form
      key="login"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.28 }}
      style={{ width: "min(360px, 90%)", display: "grid", gap: 12 }}
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 style={{ color: "#fff", marginBottom: 8, fontSize: 28, fontWeight: 800 }}>Sign In</h2>

      <AuthInput type="email" placeholder="Email" value={email} onChange={onEmailChange} />
      <AuthInput
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        value={password}
        onChange={onPasswordChange}
        rightSlot={
          <button
            type="button"
            onClick={onTogglePassword}
            style={{
              border: 0,
              background: "transparent",
              color: "var(--accent-link)",
              cursor: "pointer",
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        }
      />

      <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
        <button
          type="button"
          onClick={() => onRoleChange("user")}
          style={{
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 10,
            padding: "8px 12px",
            cursor: "pointer",
            color: role === "user" ? "#0b1531" : "#fff",
            background: role === "user" ? "var(--accent-1)" : "rgba(255,255,255,0.06)",
            fontWeight: 700,
          }}
        >
          User
        </button>
        <button
          type="button"
          onClick={() => onRoleChange("admin")}
          style={{
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 10,
            padding: "8px 12px",
            cursor: "pointer",
            color: role === "admin" ? "#0b1531" : "#fff",
            background: role === "admin" ? "var(--accent-1)" : "rgba(255,255,255,0.06)",
            fontWeight: 700,
          }}
        >
          Admin
        </button>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.985 }}
        type="submit"
        style={{
          marginTop: 6,
          border: 0,
          borderRadius: 12,
          padding: "12px 14px",
          cursor: "pointer",
          fontWeight: 800,
          color: "#0b1531",
          background: "linear-gradient(135deg, var(--accent-1), var(--accent-2))",
        }}
      >
        Login
      </motion.button>

      <a href="#" style={{ color: "#bcd8ff", textDecoration: "none", fontSize: 13 }}>
        Forgot password?
      </a>
      <button
        type="button"
        onClick={onGoDashboard}
        style={{
          border: 0,
          background: "transparent",
          color: "#fff",
          opacity: 0.85,
          textAlign: "left",
          padding: 0,
          cursor: "pointer",
          fontSize: 13,
        }}
      >
        Continue to dashboard
      </button>
    </motion.form>
  );
}

