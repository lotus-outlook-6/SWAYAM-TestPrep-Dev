import { useState, useRef, useEffect } from "react";

const UNLOCK_KEY = "totp_unlock_timestamp";
const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;

export function getIsUnlocked() {
  const ts = localStorage.getItem(UNLOCK_KEY);
  if (!ts) return false;
  const elapsed = Date.now() - Number(ts);
  return elapsed < FOUR_HOURS_MS;
}

export function setUnlocked() {
  localStorage.setItem(UNLOCK_KEY, String(Date.now()));
}

export function clearUnlocked() {
  localStorage.removeItem(UNLOCK_KEY);
}

// Returns ms remaining until lock, or 0 if already locked/expired
export function getMsUntilLock() {
  const ts = localStorage.getItem(UNLOCK_KEY);
  if (!ts) return 0;
  const elapsed = Date.now() - Number(ts);
  const remaining = FOUR_HOURS_MS - elapsed;
  return remaining > 0 ? remaining : 0;
}

export default function LockScreen({ onUnlock }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code from your authenticator app.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/verify-totp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await res.json();

      if (res.ok && data.valid) {
        setUnlocked();
        onUnlock();
      } else {
        setError("Invalid code. Try again.");
        setCode("");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.overlay}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Enter Authentication Code</h2>
        <p style={styles.subtitle}>
          Open your authenticator app and enter the current 6-digit code.
        </p>
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          placeholder="000000"
          style={styles.input}
          disabled={loading}
        />
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Verifying…" : "Unlock"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(20, 20, 25, 0.55)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
  },
  card: {
    background: "rgba(255,255,255,0.97)",
    borderRadius: 16,
    padding: "2.5rem 2rem",
    width: "min(90vw, 360px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
  },
  title: {
    margin: 0,
    fontSize: "1.25rem",
    fontWeight: 600,
    color: "#1a1a1a",
    textAlign: "center",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.875rem",
    color: "#666",
    textAlign: "center",
    lineHeight: 1.4,
  },
  input: {
    width: "100%",
    fontSize: "1.75rem",
    letterSpacing: "0.5em",
    textAlign: "center",
    padding: "0.75rem 0.5rem",
    borderRadius: 10,
    border: "1px solid #ccc",
    marginTop: "0.5rem",
    boxSizing: "border-box",
    fontVariantNumeric: "tabular-nums",
  },
  button: {
    width: "100%",
    padding: "0.75rem",
    borderRadius: 10,
    border: "none",
    background: "#111",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  error: {
    color: "#d92d20",
    fontSize: "0.85rem",
    textAlign: "center",
  },
};
