import { useState, useRef, useEffect } from "react";

const UNLOCK_KEY = "totp_unlock_expires";
const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

export function getIsUnlocked() {
  const expires = localStorage.getItem(UNLOCK_KEY);
  if (!expires) return false;
  return Date.now() < Number(expires);
}

export function setUnlocked(isAdmin) {
  const lifespan = isAdmin ? TWELVE_HOURS_MS : FOUR_HOURS_MS;
  const expires = Date.now() + lifespan;
  localStorage.setItem(UNLOCK_KEY, String(expires));
}

export function clearUnlocked() {
  localStorage.removeItem(UNLOCK_KEY);
}

export function getMsUntilLock() {
  const expires = localStorage.getItem(UNLOCK_KEY);
  if (!expires) return 0;
  const remaining = Number(expires) - Date.now();
  return remaining > 0 ? remaining : 0;
}

export default function LockScreen({ onUnlock }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  function handlePaste(e) {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").replace(/\D/g, "");
    if (!pastedData) return;

    const pasted = pastedData.slice(0, 6).split("");
    const newCode = [...code];
    pasted.forEach((char, i) => {
      if (i < 6) newCode[i] = char;
    });
    setCode(newCode);

    const nextIndex = Math.min(pasted.length, 5);
    inputRefs.current[nextIndex]?.focus();
  }

  function handleChange(index, e) {
    const val = e.target.value;
    if (!/^\d*$/.test(val)) return;

    // Only take the last typed digit (handles if the box already had a digit)
    const digit = val.slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);

    if (digit !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, e) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length !== 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    setLoading(true);
    setError("");

    // Localhost-only bypass for testing
    if (fullCode === "862026" && window.location.hostname === "localhost") {
      setFadingOut(true);
      setTimeout(() => {
        onUnlock(true); // true indicates it was a bypass
      }, 500);
      return;
    }

    try {
      // Force the "Verifying..." state to show for at least 2 seconds
      const [res] = await Promise.all([
        fetch("/api/verify-totp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: fullCode }),
        }),
        new Promise(resolve => setTimeout(resolve, 2000))
      ]);

      const data = await res.json();

      if (res.ok && data.valid) {
        setUnlocked(data.admin);
        setFadingOut(true);
        setTimeout(() => {
          onUnlock();
        }, 500); // Wait for the fade out animation to complete
      } else {
        setAttempts(a => a + 1);
        setError("Invalid code. Please try again.");
        setCode(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setAttempts(a => a + 1);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const dynamicStyles = {
    overlay: {
      ...styles.overlay,
      opacity: fadingOut ? 0 : 1,
    }
  };

  return (
    <div style={dynamicStyles.overlay}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.lockIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h2 style={styles.title}>Secure Access</h2>
          <p style={styles.subtitle}>
            Enter your 6-digit authentication code to continue.
          </p>
          {attempts >= 3 && (
            <p style={styles.hint}>
              Hint: Try finding it in SplitsBug Repository
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputContainer}>
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={2} // allow 2 so slice(-1) works if full
                value={digit}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onFocus={(e) => e.target.select()}
                onPaste={handlePaste}
                style={styles.inputBox}
                disabled={loading}
              />
            ))}
          </div>
          
          {error && <div style={styles.error}>{error}</div>}
          
          <button type="submit" style={styles.button} disabled={loading || code.join("").length !== 6}>
            {loading ? "Verifying…" : "Unlock"}
          </button>
          
          {attempts >= 3 && (
            <a 
              href="https://ig.me/m/lotus_proton_6" 
              target="_blank" 
              rel="noreferrer"
              style={styles.helpLink}
            >
              Ask developer for code?
            </a>
          )}
        </form>
      </div>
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
    background: "rgba(10, 10, 12, 0.4)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    transition: "opacity 0.5s ease",
  },
  card: {
    background: "rgba(255, 255, 255, 1)",
    borderRadius: "24px",
    padding: "2.5rem 2rem",
    width: "min(90vw, 400px)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.75rem",
  },
  lockIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: "#ede9fe",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#7c3aed",
    marginBottom: "0.5rem",
  },
  title: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: 700,
    color: "#111827",
    textAlign: "center",
    letterSpacing: "-0.025em",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.95rem",
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 1.5,
  },
  hint: {
    margin: 0,
    fontSize: "0.85rem",
    color: "#9ca3af",
    textAlign: "center",
    fontStyle: "italic",
    marginTop: "-0.25rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "0.5rem",
    width: "100%",
  },
  inputBox: {
    flex: 1,
    minWidth: "0",
    height: "3.5rem",
    fontSize: "1.5rem",
    fontWeight: 600,
    textAlign: "center",
    borderRadius: "12px",
    border: "2px solid #e5e7eb",
    background: "#fff",
    color: "#111827",
    outline: "none",
    transition: "all 0.2s ease",
  },
  button: {
    width: "100%",
    padding: "1rem",
    borderRadius: "12px",
    border: "none",
    background: "#7c3aed",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 6px -1px rgba(124, 58, 237, 0.4), 0 2px 4px -1px rgba(124, 58, 237, 0.2)",
  },
  error: {
    color: "#ef4444",
    fontSize: "0.875rem",
    fontWeight: 500,
    textAlign: "center",
    background: "#fef2f2",
    padding: "0.5rem",
    borderRadius: "8px",
    border: "1px solid #fee2e2",
  },
  helpLink: {
    textAlign: "center",
    color: "#3b82f6",
    fontSize: "0.9rem",
    fontWeight: 500,
    textDecoration: "none",
    marginTop: "-0.5rem",
    display: "inline-block",
  },
};
