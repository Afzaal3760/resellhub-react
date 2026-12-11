import { ArrowRight, Swoosh } from "./icons";
import { IMAGES } from "../data/content";

export default function Dashboard() {
  return (
    <section className="section dash-sec">
      <div className="container dash-grid">
        <div className="reveal">
          <div className="sec-head">
            <span className="eyebrow">Dashboard Preview</span>
            <span className="demo-pill" style={{ marginLeft: "12px" }}>Important Demo Showcase</span>
            <h2>One Dashboard.<br /><span className="u-blue">Complete Business Control.<Swoosh /></span></h2>
            <p>From daily orders to total earnings, manage your entire business with a powerful dashboard.</p>
          </div>
          <div className="dash-chips">
            <span className="dash-chip">Sales <b>Rs245,800</b></span>
            <span className="dash-chip">Orders <b>1,284</b></span>
            <span className="dash-chip">Profit <b>Rs48,650</b></span>
          </div>
          <a href="#dashboard" className="btn btn-primary">Explore Dashboard <ArrowRight /></a>
        </div>

        <div className="laptop reveal reveal-d1" aria-hidden="true">
          <div className="laptop-screen">
            <div className="dash-ui">
              <div className="dash-side">
                <span className="logo-mini">
                  <img src={IMAGES.brandMark} alt="" />
                  ResellHub
                </span>
                <a href="#dashboard" className="on"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" /><rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="2" /></svg>Dashboard</a>
                <a href="#dashboard"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 5h16l-1.5 11a2.5 2.5 0 0 1-2.5 2.2H8a2.5 2.5 0 0 1-2.5-2.2L4 5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>Orders</a>
                <a href="#dashboard"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>Products</a>
                <a href="#dashboard"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" /><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>Customers</a>
                <a href="#dashboard"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 17l6-6 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 7h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>Reports</a>
                <a href="#dashboard"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>Settings</a>
              </div>
              <div className="dash-main">
                <div className="dash-cards">
                  <div className="dash-mini"><small>Total Sales</small><b>Rs245,800</b></div>
                  <div className="dash-mini"><small>Total Orders</small><b>1,284</b></div>
                  <div className="dash-mini"><small>Total Profit</small><b>Rs48,650</b></div>
                  <div className="dash-mini"><small>Pending</small><b>86</b></div>
                </div>
                <div className="dash-charts">
                  <div className="dash-panel">
                    <small>Monthly Sales</small>
                    <div className="dash-bars">
                      <i style={{ height: "38%" }} /><i style={{ height: "56%" }} /><i style={{ height: "46%" }} />
                      <i style={{ height: "70%" }} /><i style={{ height: "62%" }} /><i style={{ height: "88%" }} /><i style={{ height: "100%" }} />
                    </div>
                  </div>
                  <div className="dash-panel">
                    <small>Order Performance</small>
                    <div className="donut-wrap">
                      <span className="donut" />
                      <span className="donut-val">92%</span>
                      <span className="donut-legend">Orders completed on time</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop-base" />
        </div>
      </div>
    </section>
  );
}
