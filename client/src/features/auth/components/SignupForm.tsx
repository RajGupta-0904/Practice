import { motion } from "framer-motion";
import AuthInput from "./AuthInput";

type SignupFormProps = {
  name: string;
  email: string;
  password: string;
  showPassword: boolean;
  strength: number;
  strengthLabel: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onGoDashboard: () => void;
};

export default function SignupForm({
  name,
  email,
  password,
  showPassword,
  strength,
  strengthLabel,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onTogglePassword,
  onGoDashboard,
}: SignupFormProps) {
  return (
    <motion.form
      key="signup"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.28 }}
      style={{ width: "min(360px, 90%)", display: "grid", gap: 12 }}
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 style={{ color: "#fff", marginBottom: 8, fontSize: 28, fontWeight: 800 }}>
        Create Account
      </h2>

      <AuthInput type="text" placeholder="Full Name" value={name} onChange={onNameChange} />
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

      <div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 999,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <motion.div
            animate={{ width: `${(strength / 4) * 100}%` }}
            transition={{ duration: 0.2 }}
            style={{
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #ff8b8b, #ffd57d, #80e4d8, #9bc9ff)",
            }}
          />
        </div>
        <p style={{ marginTop: 6, fontSize: 12, color: "var(--text-muted)" }}>
          Password strength: {strengthLabel}
        </p>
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
        Sign Up
      </motion.button>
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

