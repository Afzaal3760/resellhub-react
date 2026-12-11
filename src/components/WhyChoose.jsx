import { IMAGES } from "../data/content";
import { ArrowUpRight } from "./icons";

export default function WhyChoose() {
  return (
    <section className="section why-sec" id="why-choose">
      <div className="container">
        <header className="why-heading reveal">
          <div className="why-heading-copy">
            <span className="why-eyebrow">Why Choose Our Platform</span>
            <h2>
              Everything Simplified.
              <br />
              <span>Business Amplified.</span>
            </h2>
          </div>
          <p>
            A complete reselling solution that helps you sell, earn and grow —
            without inventory, with trusted suppliers and nationwide delivery.
          </p>
        </header>

        <div className="why-grid">
          <figure className="why-photo reveal">
            <img
              className="why-photo-main"
              src={IMAGES.whyReseller}
              alt="Reseller using her phone to manage her business"
              loading="lazy"
            />
            <img
              className="why-zero-inventory"
              src={IMAGES.whyZeroInventory}
              alt="Zero Inventory Investment"
              loading="lazy"
            />
          </figure>

          <figure className="why-benefits-card reveal reveal-d1">
            <img
              src={IMAGES.whyKeyBenefits}
              alt="Key benefits: trusted suppliers, nationwide delivery, cash on delivery, and real-time tracking"
              loading="lazy"
            />
          </figure>

          <div className="why-side">
            <figure className="why-coverage-card reveal reveal-d2">
              <img
                src={IMAGES.whyNationwide}
                alt="100% nationwide coverage, represented by a delivery parcel and location pin"
                loading="lazy"
              />
            </figure>
            <div className="why-earnings-card">
              <img
                src={IMAGES.whySecureEarnings}
                alt="Secure earnings: track profits, wallet balances, and withdrawals."
                loading="lazy"
              />
              <a className="why-start-selling" href="#marketplace">
                Start Selling Now <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
