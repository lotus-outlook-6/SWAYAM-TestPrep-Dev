import React, { useState, useEffect } from 'react';

export default function NotFoundScreen() {
  const [countdown, setCountdown] = useState(25);

  // Auto-redirect countdown — navigates to the bare domain
  useEffect(() => {
    if (countdown <= 0) {
      window.location.href = '/';
      return;
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-surface select-none px-space-24">
      <div className="relative flex flex-col items-center text-center max-w-md pb-space-32">
        {/* 404 number */}
        <h1
          className="font-display-lg text-[120px] sm:text-[160px] font-black leading-none tracking-tighter mb-space-8 relative z-10"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-tertiary), var(--color-secondary))',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'gradientShift 4s ease infinite',
          }}
        >
          404
        </h1>

        {/* Title */}
        <h2 className="font-headline-md text-[22px] sm:text-[26px] text-on-surface mb-space-8 leading-tight relative z-10">
          Page Not Found
        </h2>

        {/* Subtitle */}
        <p className="font-body-md text-on-surface-variant mb-space-24 leading-relaxed max-w-[320px] relative z-10">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Auto-redirect countdown */}
        <div className="flex items-center gap-space-12 relative z-10 mb-space-24">
          <div className="relative w-10 h-10">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle
                cx="18" cy="18" r="15.5"
                fill="none"
                stroke="var(--color-outline-variant)"
                strokeWidth="2"
                opacity="0.3"
              />
              <circle
                cx="18" cy="18" r="15.5"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
                strokeDasharray={`${(countdown / 25) * 97.4} 97.4`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dasharray 1s linear' }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-label-lg text-[13px] text-primary font-bold tabular-nums">
              {countdown}
            </span>
          </div>
          <span className="font-body-md text-on-surface-variant">
            Redirecting to home…
          </span>
        </div>

        {/* Ask developer button — appears at 10 seconds */}
        <div
          className="absolute left-0 w-full flex justify-center transition-all duration-700 ease-in-out z-0"
          style={{
            bottom: '0',
            transform: `translateY(${countdown <= 10 ? '100%' : '0'})`,
            opacity: countdown <= 10 ? 1 : 0,
            pointerEvents: countdown <= 10 ? 'auto' : 'none',
          }}
        >
          <a
            href="https://ig.me/m/lotus_proton_6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-space-8 px-space-20 py-space-12 rounded-xl bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high active:scale-[0.98] transition-all border border-outline-variant/30 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[20px] text-primary">chat</span>
            <span>Ask developer for fix</span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </main>
  );
}
