import { useState } from "react";
import { ArrowRight, Swoosh } from "./icons";
import { FEATURE_TABS, IMAGES } from "../data/content";

const TAB_ICONS = {
  ai: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" fill="currentColor" /></svg>,
  search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.8-3.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  inventory: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M12 22V12M3 7l9 5 9-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>,
  analytics: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  referral: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="7" cy="8" r="3" stroke="currentColor" strokeWidth="2" /><circle cx="17" cy="9" r="2.4" stroke="currentColor" strokeWidth="2" /><path d="M2.5 19c.8-3 2.6-4.5 4.5-4.5S10.7 16 11.5 19M14 19c.5-2.2 1.8-3.4 3.2-3.4 1.5 0 2.8 1.2 3.3 3.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  secure: <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2 20 5.5v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6L12 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m8.5 12 2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
};

const CHECKLIST = ["Smart Search", "Live Inventory", "Business Analytics", "Referral Rewards", "Secure Operations"];

export default function Features() {
  const [active, setActive] = useState("ai");
  const current = FEATURE_TABS.find((tab) => tab.id === active) || FEATURE_TABS[0];

  return (
    <section className="section features-sec" id="features">
      <div className="container">
        <header className="features-heading reveal">
          <div className="features-heading-copy">
            <span className="features-eyebrow">Smart Platform Features</span>
            <h2>
              Powerful Technology.
              <br />
              <span className="features-highlight">Smarter Selling.<Swoosh /></span>
            </h2>
          </div>
          <a href="#features" className="features-explore">
            Explore Features <ArrowRight />
          </a>
        </header>

        <div className="features-grid">
          <div className="feature-tabs reveal" role="tablist" aria-label="Platform features">
            {FEATURE_TABS.map((tab) => (
              <button
                key={tab.id}
                id={`feature-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active === tab.id}
                aria-controls="feature-panel"
                className={`feature-tab${active === tab.id ? " on" : ""}`}
                onClick={() => setActive(tab.id)}
              >
                <span className="ic">{TAB_ICONS[tab.id]}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <figure className="feature-media reveal reveal-d1">
            <img src={IMAGES.laptop} alt="Laptop showing the ResellHub dashboard" loading="lazy" />
          </figure>

          <div
            className="feature-detail-wrap reveal reveal-d2"
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`feature-tab-${current.id}`}
          >
            <div className={`feature-detail${current.id === "ai" ? " is-art" : ""}`} key={current.id}>
              {current.id === "ai" ? (
                <img
                  className="feature-detail-image"
                  src={IMAGES.featureDetails}
                  alt="AI Product Recommendations. Discover products based on trends and customer interests, with smart search, live inventory, business analytics, referral rewards, and secure operations."
                  loading="lazy"
                />
              ) : (
                <>
                  <h3>{current.title}</h3>
                  <p>{current.desc}</p>
                  {CHECKLIST.map((item) => (
                    <div className="feature-check" key={item}>
                      <span className="ck">
                        <img src={IMAGES.featureCheckBackground} alt="" aria-hidden="true" />
                        <img className="check-mark" src={IMAGES.featureArrow} alt="" aria-hidden="true" />
                      </span>
                      {item}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
