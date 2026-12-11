import { ArrowRight, Swoosh } from "./icons";

const FEATS = [
  {
    label: "Easy Product Browsing",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M6 8h12l-1 11a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 8z" stroke="#0066FF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Instant Order Notifications",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8z" stroke="#0066FF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M10.3 20a2 2 0 0 0 3.4 0" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Live Earnings Tracking",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M6 19v-6M12 19V9M18 19V5" stroke="#0066FF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Quick Social Sharing",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="18" cy="5.5" r="2.5" stroke="#0066FF" strokeWidth="2" />
        <circle cx="6" cy="12" r="2.5" stroke="#0066FF" strokeWidth="2" />
        <circle cx="18" cy="18.5" r="2.5" stroke="#0066FF" strokeWidth="2" />
        <path d="m8.3 10.9 7.4-4.2M8.3 13.1l7.4 4.2" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Manage Your Business Anywhere",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="7" y="3" width="10" height="18" rx="2.5" stroke="#0066FF" strokeWidth="2" />
        <path d="M11 17.5h2" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function MobileApp() {
  return (
    <section className="section app-sec">
      <div className="container app-grid">
        <div className="reveal">
          <div className="sec-head">
            <span className="eyebrow">Mobile App Promotion</span>
            <h2>
              Your Business Goes
              <br />
              <span className="u-blue">
                Wherever You Go.
                <Swoosh />
              </span>
            </h2>
            <p>
              Manage products, receive orders, track deliveries and monitor
              earnings directly from your smartphone.
            </p>
          </div>
          <div className="app-feats">
            {FEATS.map((f, i) => (
              <div
                className={`app-feat reveal reveal-d${(i % 4) + 1}`}
                key={f.label}
              >
                <span className="app-ic">{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
          <a href="#app" className="btn btn-primary">
            Explore Mobile App <ArrowRight />
          </a>
        </div>

        <div className="app-visual reveal reveal-d1">
          <img
            src="/images/mobile-app-mockup.jpg"
            alt="ResellHub mobile app screens showing earnings dashboard and product catalog"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
