import { useEffect, useState } from "react";

const BRAND = "ResellHub".split("");

export default function Loader({ onComplete }) {
  const [count, setCount] = useState(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 18);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (count === 100) {
      const t1 = setTimeout(() => setExiting(true), 220);
      const t2 = setTimeout(() => onComplete?.(), 720);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [count, onComplete]);

  return (
    <div className={`site-loader${exiting ? " is-exiting" : ""}`} aria-hidden="true">
      <div className="loader-center">
        <div className={`loader-brand${exiting ? " is-flying" : ""}`}>
          <img
            className="loader-logo"
            src="/images/resellhub-logo.png"
            alt="ResellHub logo"
          />
          <div className="loader-word" aria-label="ResellHub">
            {BRAND.map((ch, idx) => (
              <span
                key={idx}
                className={idx >= 6 ? "is-blue" : ""}
                style={{ animationDelay: `${idx * 65}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
        <div className="loader-bar">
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
