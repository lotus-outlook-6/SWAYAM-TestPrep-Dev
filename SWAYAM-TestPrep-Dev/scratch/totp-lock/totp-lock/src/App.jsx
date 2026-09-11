import { useState, useEffect, useRef } from "react";
import LockScreen, {
  getIsUnlocked,
  getMsUntilLock,
  clearUnlocked,
} from "./LockScreen";
import "./App.css";

function App() {
  const [locked, setLocked] = useState(!getIsUnlocked());
  const timerRef = useRef(null);

  // Schedule (or reschedule) the auto-lock to fire exactly when the
  // 4-hour window expires, without needing a refresh.
  useEffect(() => {
    if (locked) return; // nothing to schedule while locked

    function scheduleLock() {
      const msRemaining = getMsUntilLock();

      if (msRemaining <= 0) {
        clearUnlocked();
        setLocked(true);
        return;
      }

      // setTimeout has a max safe delay (~24.8 days), way more than 4h,
      // so a single timeout is enough here.
      timerRef.current = setTimeout(() => {
        clearUnlocked();
        setLocked(true);
      }, msRemaining);
    }

    scheduleLock();

    // Also re-check when the tab becomes visible again (covers laptop
    // sleep/wake, backgrounded mobile tabs, etc., where timers can stall).
    function handleVisibility() {
      if (document.visibilityState === "visible") {
        if (!getIsUnlocked()) {
          clearUnlocked();
          setLocked(true);
        }
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearTimeout(timerRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [locked]);

  return (
    <>
      <div style={{ filter: locked ? "blur(6px)" : "none", pointerEvents: locked ? "none" : "auto" }}>
        {/* ==== Your actual site/app content goes here ==== */}
        <div style={{ padding: "3rem", textAlign: "center" }}>
          <h1>Your Site Content</h1>
          <p>This is the protected content. It's only visible after entering a valid authenticator code.</p>
        </div>
        {/* ================================================= */}
      </div>

      {locked && <LockScreen onUnlock={() => setLocked(false)} />}
    </>
  );
}

export default App;
