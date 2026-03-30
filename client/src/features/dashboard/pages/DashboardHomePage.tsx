import { motion } from "framer-motion";

export default function DashboardHomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, var(--bg-0), var(--bg-1) 60%, var(--bg-2))",
        color: "var(--text-primary)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Dashboard</h2>
        <p style={{ color: "var(--text-muted)" }}>Intro played and then redirected here.</p>
        <div style={{ marginTop: 16 }}>
          <a href="/auth" style={{ color: "var(--accent-link)", fontWeight: 700 }}>
            Open Login / Signup page
          </a>
        </div>
      </motion.div>
    </div>
  );
}

