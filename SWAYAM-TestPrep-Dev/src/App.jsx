import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import PdfScreen from './screens/PdfScreen';
import LockScreen, { getIsUnlocked, getMsUntilLock, clearUnlocked } from './components/LockScreen';

function App() {
  const [locked, setLocked] = useState(!getIsUnlocked());
  const timerRef = useRef(null);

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
            <Route element={<MainLayout />}>
              <Route path="/:subjectId" element={<HomeScreen />} />
              <Route path="/:subjectId/practice" element={<QuizScreen />} />
              <Route path="/:subjectId/pdf" element={<PdfScreen />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>

      {locked && <LockScreen onUnlock={(isBypass) => {
        if (isBypass) window.__LOCAL_BYPASS = true;
        setLocked(false);
      }} />}
    </>
  );
}

export default App;
