import { useEffect, useState } from "react";

export default function Loader({ onComplete }) {
  const [count, setCount] = useState(1);
  const [minTimeDone, setMinTimeDone] = useState(false);
  const [appReady, setAppReady] = useState(() =>
    typeof document !== "undefined" ? document.readyState === "complete" : true
  );
  const [exiting, setExiting] = useState(false);

  // Enforce minimum 1.5s display time
  useEffect(() => {
    const timer = setTimeout(() => setMinTimeDone(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Wait for actual app/window load completion
  useEffect(() => {
    if (appReady) return;
    const onLoad = () => setAppReady(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, [appReady]);

  // Smooth progress counter (pauses at 99 until both minTimeDone and appReady)
  useEffect(() => {
    const canFinish = minTimeDone && appReady;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (canFinish) return prev >= 100 ? 100 : prev + 2;
        return prev >= 99 ? 99 : prev + 1;
      });
    }, 18);
    return () => clearInterval(interval);
  }, [minTimeDone, appReady]);

  // Elegant fade-out once 100% is reached
  useEffect(() => {
    if (count < 100) return;
    const t1 = setTimeout(() => setExiting(true), 180);
    const t2 = setTimeout(() => onComplete?.(), 680);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [count, onComplete]);

  return (
    <div className={`site-loader${exiting ? " is-exiting" : ""}`} role="status" aria-label="Loading ResellHub">
      <div className="loader-center">
        <div className="loader-emblem">
          <span className="loader-ring ring-outer" aria-hidden="true" />
          <span className="loader-ring ring-inner" aria-hidden="true" />
          <div className="loader-logo-wrap">
            <img
              className="loader-logo"
              src="/images/resellhub-logo.png"
              alt="ResellHub 3D shopping bag logo"
            />
            <span className="loader-shimmer" aria-hidden="true" />
          </div>
        </div>

        <div className="loader-copy">
          <div className="loader-title">
            Resell<span>Hub</span>
          </div>
          <p className="loader-tagline">Your Marketplace. Your Growth.</p>
        </div>

        <div className="loader-bar" aria-hidden="true">
          <span style={{ width: `${count}%` }} />
        </div>

        <div className="loader-count-center">
          <b>{count}</b>
          <span>%</span>
        </div>
      </div>
    </div>
  );
}
