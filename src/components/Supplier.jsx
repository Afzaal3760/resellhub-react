import { IMAGES } from "../data/content";

const FEATURES = [
  { title: "Expand Your Customer Network", image: IMAGES.supplierNetwork },
  { title: "Manage Products & Inventory", image: IMAGES.supplierInventory },
  { title: "Receive and Process Orders", image: IMAGES.supplierOrders },
  { title: "Monitor Sales & Payments", image: IMAGES.supplierSales, wide: true },
  { title: "Track Returns & Performance", image: IMAGES.supplierPerformance, wide: true },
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
              <figure
                className={`supplier-feature${feature.wide ? " supplier-feature-wide" : ""}`}
                key={feature.title}
              >
                <img src={feature.image} alt={feature.title} loading="lazy" />
              </figure>
            ))}
          </div>

          <a className="supplier-cta" href="#suppliers" aria-label="Become a Supplier">
            <img src={IMAGES.supplierCta} alt="" loading="lazy" />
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
