import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';
import MainLayout from './components/MainLayout';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import PdfScreen from './screens/PdfScreen';
import NotFoundScreen from './screens/NotFoundScreen';
import LockScreen, { getIsUnlocked, getMsUntilLock, clearUnlocked, getIsAdmin } from './components/LockScreen';
import { subjects } from './data/dataRegistry';

// Capture the initial URL path at page load time (before any React routing).
// This resets on every full page reload (including refresh).
const initialPath = window.location.pathname;

// Check if a path corresponds to a valid app route
function isValidAppRoute(path) {
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) return true; // root "/"
  if (parts.length === 1) return parts[0] in subjects; // /rms, /sh
  if (parts.length === 2) return (parts[0] in subjects) && ['assessment', 'pdf'].includes(parts[1]); // /rms/assessment, /sh/pdf
  return false;
}

// Admin users can refresh on valid routes without seeing 404.
// Non-admin users must enter via "/" — refreshing on any sub-route shows 404.
// Gibberish routes always show 404 regardless of admin status.
const shouldMountRoutes = initialPath === '/' || (getIsAdmin() && isValidAppRoute(initialPath));

export function getThemeForTime(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 4 && hour < 15) return 'light';
  if (hour >= 15 && hour < 18) return 'sepia';
  if (hour >= 18 && hour < 24) return 'grey';
  return 'amoled';
}

function App() {
  const [locked, setLocked] = useState(!getIsUnlocked());
  const timerRef = useRef(null);

  useEffect(() => {
    // Apply global time-based theme
    const applyTheme = () => {
      // Don't override if easter egg is active (handled via a global class or just let easter egg override data-theme directly)
      if (document.documentElement.hasAttribute('data-easter-egg')) return;
      document.documentElement.setAttribute('data-theme', getThemeForTime());
    };
    applyTheme();
    const themeInterval = setInterval(applyTheme, 60000); // Check every minute
    return () => clearInterval(themeInterval);
  }, []);

  useEffect(() => {
    if (locked || window.__LOCAL_BYPASS) return; // skip if locked or locally bypassed

    function scheduleLock() {
      const msRemaining = getMsUntilLock();

      if (msRemaining <= 0) {
        clearUnlocked();
        setLocked(true);
        return;
      }

      timerRef.current = setTimeout(() => {
        clearUnlocked();
        setLocked(true);
      }, msRemaining);
    }

    scheduleLock();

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
      <div style={{ 
        filter: locked ? "blur(4px)" : "none", 
        pointerEvents: locked ? "none" : "auto", 
        minHeight: "100vh",
        transition: "filter 0.5s ease"
      }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/rms" replace />} />
            {/* Mount app routes only if:
                - Page was loaded from "/" (normal entry), OR
                - User is admin AND the path is a valid route (admin refresh bypass)
                Gibberish routes always fall through to the 404 catch-all. */}
            {shouldMountRoutes && (
              <Route element={<MainLayout />}>
                <Route path="/:subjectId" element={<HomeScreen />} />
                <Route path="/:subjectId/assessment" element={<QuizScreen />} />
                <Route path="/:subjectId/pdf" element={<PdfScreen />} />
              </Route>
            )}
            <Route path="*" element={<NotFoundScreen />} />
          </Routes>
        </BrowserRouter>
      </div>

      {locked && <LockScreen onUnlock={(isBypass) => {
        if (isBypass) window.__LOCAL_BYPASS = true;
        setLocked(false);
      }} />}
      <SpeedInsights />
      <Analytics />
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default App;
