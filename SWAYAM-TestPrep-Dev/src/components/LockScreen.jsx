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
  localStorage.setItem('is_admin', String(!!isAdmin));
}

export function clearUnlocked() {
  localStorage.removeItem(UNLOCK_KEY);
  localStorage.removeItem('is_admin');
}

export function getIsAdmin() {
  const adminFlag = localStorage.getItem('is_admin');
  const expires = localStorage.getItem(UNLOCK_KEY);
  if (!adminFlag || !expires) return false;
  return adminFlag === 'true' && Date.now() < Number(expires);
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
    if (fullCode === "862026" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
      document.activeElement?.blur();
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
        document.activeElement?.blur();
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

  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-md transition-opacity duration-500 ${fadingOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="bg-surface-container-lowest rounded-3xl py-10 px-8 w-[90vw] max-w-[400px] shadow-2xl border border-outline-variant/30 flex flex-col gap-8 transition-colors duration-300">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 transition-colors duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h2 className="m-0 text-2xl font-headline-sm font-bold text-on-surface text-center tracking-tight transition-colors duration-300">Secure Access</h2>
          <p className="m-0 text-[15px] font-body-md text-on-surface-variant text-center leading-relaxed transition-colors duration-300">
            Enter your 6-digit authentication code to continue.
          </p>
          {attempts >= 3 && (
            <p className="m-0 text-sm font-body-sm text-on-surface-variant text-center italic -mt-1 transition-colors duration-300">
              Hint: Try finding it in SplitsBug Repository
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex justify-between gap-2 w-full">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={digit}
                onChange={(e) => handleChange(index, e)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onFocus={(e) => e.target.select()}
                onPaste={handlePaste}
                disabled={loading}
                className="flex-1 min-w-0 h-14 text-2xl font-semibold text-center rounded-xl border-2 border-outline-variant/50 bg-surface text-on-surface focus:outline-none focus:border-primary transition-colors duration-200 disabled:opacity-50"
              />
            ))}
          </div>
          
          {error && <div className="text-error text-sm font-medium text-center bg-error/10 p-2 rounded-lg border border-error/20 transition-colors duration-300">{error}</div>}
          
          <button 
            type="submit" 
            disabled={loading || code.join("").length !== 6}
            className="w-full py-4 rounded-xl bg-primary text-on-primary text-base font-semibold cursor-pointer transition-all duration-200 shadow-md hover:shadow-lg hover:bg-primary/95 disabled:opacity-50"
          >
            {loading ? "Verifying…" : "Unlock"}
          </button>
          
          {attempts >= 3 && (
            <a 
              href="https://ig.me/m/lotus_proton_6" 
              target="_blank" 
              rel="noreferrer"
              className="text-center text-primary text-sm font-medium no-underline -mt-2 inline-block hover:underline transition-colors duration-300"
            >
              Ask developer for code?
            </a>
          )}
        </form>
      </div>
    </div>
  );
}
