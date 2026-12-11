import { IMAGES } from "../data/content";

const CARDS = [
  {
    title: "Smart Reseller Dashboard",
    text: "Monitor orders, sales, earnings, pending payments and business performance in one place.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="10" rx="2" stroke="currentColor" strokeWidth="2" /><rect x="13" y="3" width="8" height="6" rx="2" stroke="currentColor" strokeWidth="2" /><rect x="13" y="11" width="8" height="10" rx="2" stroke="currentColor" strokeWidth="2" /><rect x="3" y="15" width="8" height="6" rx="2" stroke="currentColor" strokeWidth="2" /></svg>,
  },
  {
    title: "Instant Profit Calculator",
    text: "Set your selling price within supplier limits and see your expected earnings instantly.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2.5" stroke="currentColor" strokeWidth="2" /><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
  {
    title: "Easy Social Sharing",
    text: "Share product images, descriptions and prices directly through WhatsApp and Facebook.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="6" cy="12" r="2.6" stroke="currentColor" strokeWidth="2" /><circle cx="18" cy="6" r="2.6" stroke="currentColor" strokeWidth="2" /><circle cx="18" cy="18" r="2.6" stroke="currentColor" strokeWidth="2" /><path d="m8.3 10.8 7.4-3.6M8.3 13.2l7.4 3.6" stroke="currentColor" strokeWidth="2" /></svg>,
  },
  {
    title: "Earnings & Wallet",
    text: "Track available balance, completed earnings, withdrawals and transaction history.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2" /><path d="M16 12.5h.01M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
];

export default function BuiltFor() {
  return (
    <section className="built-sec" id="resellers">
      <div className="built-banner">
        <img src={IMAGES.office} alt="Office desk with laptop, plants and delivery boxes" loading="lazy" />
        <div className="container built-content reveal">
          <span className="eyebrow">Built for Every Reseller</span>
          <h2>Your Business, Your Way.<br /><span>Your Profit, Your Control.</span></h2>
          <p>Everything you need to manage and grow your reselling business from one powerful dashboard.</p>
        </div>
      </div>
      <div className="container">
        <div className="built-cards">
          {CARDS.map((c, i) => (
            <article className={`built-card reveal reveal-d${i + 1}`} key={c.title}>
              <span className="ic">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
