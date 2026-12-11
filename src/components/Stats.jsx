import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const dur = 1400;
          const tick = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <b ref={ref}>{val.toLocaleString("en-US")}{suffix}</b>;
}

const STATS = [
  {
    value: 10000, suffix: "+", label: "Products Available",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" stroke="#0066FF" strokeWidth="1.9" strokeLinejoin="round" /><path d="M12 22V12M3 7l9 5 9-5" stroke="#0066FF" strokeWidth="1.9" strokeLinejoin="round" /></svg>,
  },
  {
    value: 50, suffix: "+", label: "Product Categories",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="#0066FF" strokeWidth="1.9" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="#0066FF" strokeWidth="1.9" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="#0066FF" strokeWidth="1.9" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="#0066FF" strokeWidth="1.9" /></svg>,
  },
  {
    value: 100, suffix: "%", label: "Nationwide Coverage",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7V9z" stroke="#0066FF" strokeWidth="1.9" strokeLinejoin="round" /><circle cx="6.5" cy="17.5" r="1.8" stroke="#0066FF" strokeWidth="1.9" /><circle cx="17" cy="17.5" r="1.8" stroke="#0066FF" strokeWidth="1.9" /></svg>,
  },
  {
    value: null, label: "Reselling Platform",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="m12 3 9 5-9 5-9-5 9-5z" stroke="#0066FF" strokeWidth="1.9" strokeLinejoin="round" /><path d="m3.5 13 8.5 4.7L20.5 13" stroke="#0066FF" strokeWidth="1.9" strokeLinejoin="round" /></svg>,
  },
];

export default function Stats() {
  return (
    <section className="stats-sec" id="stats">
      <div className="container">
        <div className="stats-card">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <span className="ic">{s.icon}</span>
              <div className="stat-copy">
                {s.value !== null ? <Counter to={s.value} suffix={s.suffix} /> : <b>All-in-One</b>}
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
