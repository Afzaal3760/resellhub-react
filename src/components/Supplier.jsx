import { IMAGES } from "../data/content";
import { ArrowRight } from "./icons";

const FEATURES = [
  {
    title: "Expand Your Customer Network",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9.5" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="2" />
        <path d="M3.5 19c1-3 3.3-4.5 6-4.5s5 1.5 6 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 5.8a3 3 0 0 1 0 5.4M17.5 14.8c1.9.4 3.2 1.7 3.8 4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Manage Products & Inventory",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Receive and Process Orders",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 4h2.5l2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.5a1.5 1.5 0 0 0 1.4-1.1L21 7H6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9.5" cy="19.5" r="1.5" fill="currentColor" />
        <circle cx="17.5" cy="19.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Monitor Sales & Payments",
    wide: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="13" width="3.5" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
        <rect x="10.25" y="9" width="3.5" height="11" rx="1" stroke="currentColor" strokeWidth="2" />
        <rect x="16.5" y="4" width="3.5" height="16" rx="1" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Track Returns & Performance",
    wide: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 11a8 8 0 0 0-14.3-4.8L4 8m0-4v4h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 13a8 8 0 0 0 14.3 4.8L20 16m0 4v-4h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Supplier() {
  return (
    <section className="section supplier-sec" id="suppliers">
      <div className="container supplier-grid">
        <div className="supplier-copy reveal">
          <div className="supplier-intro">
            <span className="supplier-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m8 12 3.2 3.2a2 2 0 0 0 2.8-2.8l-1.6-1.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="m14 10 1.4-1.4a2 2 0 0 1 2.8 0l2.2 2.2-3.1 3.1M7 8 3.5 11.5l4.8 4.8 3-3M8 8l2-2a2 2 0 0 1 2.8 0L15 8.2M6.5 14.5l-1.2 1.2M9 17l-1.2 1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Supplier Partnership
            </span>
            <h2 className="supplier-heading">
              Grow Your Business.
              <br />
              Reach <span className="supplier-highlight">Thousands of Resellers.</span>
            </h2>
            <p>
              Turn your product inventory into more sales by connecting with an
              active network of resellers across Pakistan.
            </p>
          </div>

          <div className="supplier-feats">
            {FEATURES.map((feature) => (
              <div
                className={`supplier-feature${feature.wide ? " supplier-feature-wide" : ""}`}
                key={feature.title}
              >
                <span className="supplier-feature-ic">{feature.icon}</span>
                <span className="supplier-feature-title">{feature.title}</span>
              </div>
            ))}
          </div>

          <a className="supplier-cta" href="#suppliers">
            Become a Supplier <ArrowRight size={18} />
          </a>
        </div>

        <figure className="supplier-photo reveal reveal-d1">
          <img
            src={IMAGES.supplierPortrait}
            alt="Supplier standing in a warehouse with reseller network and nationwide coverage"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
