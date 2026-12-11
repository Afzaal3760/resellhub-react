import { useEffect, useState } from "react";
import { Swoosh } from "./icons";

const STEPS = [
  {
    num: "01",
    title: "Create Your Account",
    text: "Sign up in minutes using your mobile number or email.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" /><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
  {
    num: "02",
    title: "Discover Products",
    text: "Browse trending products from trusted suppliers.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.8-3.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
  {
    num: "03",
    title: "Set Your Profit",
    text: "Choose your selling price and calculate earnings instantly.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 6.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 1.8 2.6 5 3.2 5 1.4 5 3.3-2.2 3-5 3-5-1.1-5-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
  {
    num: "04",
    title: "Earn on Every Order",
    text: "We handle fulfillment while you track sales and profit.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => {
      setIsMobile(e.matches);
      setActive(0);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isMobile]);

  return (
    <section className="section how-sec" id="how-it-works">
      <div className="container">
        <div className="sec-head reveal">
          <span className="eyebrow">How It Works</span>
          <h2>Start Selling in <span className="u-blue">4 Simple Steps<Swoosh /></span></h2>
          <p>Discover how easy it is to launch your reselling business without managing inventory.</p>
        </div>
        <div className="steps-wrap">
          <div
            className="steps"
            style={isMobile ? { transform: `translateX(-${active * 100}%)` } : undefined}
          >
            {STEPS.map((s, i) => (
              <article className={`step-card reveal reveal-d${i + 1}`} key={s.num}>
                <span className="step-num">{s.num}</span>
                <span className="step-ic">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
