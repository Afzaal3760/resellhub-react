import { ArrowRight, PlayCircle, SearchIcon, Swoosh, Check } from "./icons";
import { IMAGES } from "../data/content";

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
            <a href="#marketplace" className="btn btn-primary">Start Reselling <ArrowRight /></a>
            <a href="#how-it-works" className="btn btn-outline"><PlayCircle /> How It Works</a>
          </div>
        </div>

        <div className="hero-art reveal reveal-d2" aria-hidden="true">
          <div className="podium" />
          <div className="phone-wrap">
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-notch" />
                <div className="app-search"><SearchIcon /> Search products…</div>
                <div className="app-cats">
                  <span className="app-cat on"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4 8 6l2 3-3 9h10l-3-9 2-3-4-2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg></i>Fashion</span>
                  <span className="app-cat"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg></i>Beauty</span>
                  <span className="app-cat"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="m4 11 8-7 8 7v9h-5v-6h-6v6H4v-9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg></i>Home</span>
                  <span className="app-cat"><i><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" /></svg></i>Electronics</span>
                </div>
                <div className="app-product">
                  <img src={IMAGES.earbuds} alt="" />
                  <div>
                    <b>Wireless Headphones</b>
                    <span>Rs4,250</span><s>Rs5,000</s>
                  </div>
                </div>
                <div className="app-nav">
                  <span className="on"><svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="m4 11 8-7 8 7v9h-5v-6h-6v6H4v-9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>Home</span>
                  <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" /></svg>Shop</span>
                  <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>Saved</span>
                  <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" /><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>Profile</span>
                </div>
              </div>
            </div>
          </div>

          <div className="float-card float-profit">
            <small>Total Profit</small>
            <b>₨48,650 <span className="up">↑ +26%</span></b>
            <div className="float-bars">
              <i style={{ height: "12px" }} /><i style={{ height: "20px" }} /><i style={{ height: "15px" }} />
              <i style={{ height: "26px" }} /><i style={{ height: "19px" }} /><i style={{ height: "30px" }} />
            </div>
          </div>

          <div className="float-card float-delivery">
            <span className="ic"><Check size={19} /></span>
            <span><b>Nationwide Delivery</b><small>Cash on Delivery available</small></span>
          </div>

          <div className="hero-boxes">
            <span className="badge"><Check size={14} /></span>
            <div className="box"><b>R</b></div>
            <div className="box"><b>R</b></div>
          </div>
        </div>
      </div>

      <svg className="hero-wave" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 32 C 240 64, 480 0, 720 28 S 1200 60, 1440 24 L1440 64 L0 64 Z" fill="#ffffff" opacity="0.55" />
        <path d="M0 44 C 260 64, 520 18, 780 40 S 1220 64, 1440 38 L1440 64 L0 64 Z" fill="#ffffff" />
      </svg>
    </section>
  );
}
