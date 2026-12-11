import { ArrowRight, Check, PlayCircle, Swoosh } from "./icons";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow reveal"><span className="dot" />Reselling &amp; Dropshipping Platform</span>
          <h1 className="reveal reveal-d1">
            Start Your Online Business &amp; Earn{" "}
            <span className="hl">With Reselling<Swoosh /></span>
          </h1>
          <p className="lead reveal reveal-d2">
            Access trending products, set your own selling price, and earn profit on every order — without holding inventory.
          </p>
          <div className="hero-cta reveal reveal-d3">
            <a href="#resellers" className="btn btn-primary">Start Reselling <ArrowRight /></a>
            <a href="#how-it-works" className="btn btn-outline"><PlayCircle /> How It Works</a>
          </div>
        </div>

        <div className="hero-mobile-cards reveal reveal-d3" aria-hidden="true">
          <div className="hm-card hm-profit">
            <small>Total Profit</small>
            <b>₨48,650</b>
            <span className="hm-up">↑ +26%</span>
            <div className="hm-bars">
              <i style={{ height: "28%" }} />
              <i style={{ height: "42%" }} />
              <i style={{ height: "58%" }} />
              <i style={{ height: "48%" }} />
              <i style={{ height: "76%" }} />
              <i style={{ height: "100%" }} />
            </div>
          </div>

          <div className="hm-card hm-delivery">
            <span className="hm-del-ic"><Check size={16} /></span>
            <div>
              <b>Nationwide</b>
              <span>Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
