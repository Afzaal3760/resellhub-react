import { Swoosh } from "./icons";

const METHODS = [
  {
    title: "Cash on Delivery",
    text: "Pay when your order arrives.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="6" width="19" height="12" rx="2.5" stroke="#0066FF" strokeWidth="2" /><circle cx="16.5" cy="12" r="2.6" stroke="#0066FF" strokeWidth="2" /><path d="M5.5 9.5h.01M5.5 14.5h.01" stroke="#0066FF" strokeWidth="2.4" strokeLinecap="round" /></svg>,
  },
  {
    title: "Digital Wallets",
    text: "JazzCash & Easypaisa.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="#0066FF" strokeWidth="2" /><path d="M16 12.5h.01M3 9.5h18" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" /></svg>,
  },
  {
    title: "Bank Transfers",
    text: "Convenient account transfers.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="m3 9 9-6 9 6M4 9v11M20 9v11M8 12v5M12 12v5M16 12v5M2 20h20" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  },
  {
    title: "Order Tracking",
    text: "Follow every delivery status.",
    icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" stroke="#0066FF" strokeWidth="2" /><circle cx="12" cy="10" r="2.6" stroke="#0066FF" strokeWidth="2" /></svg>,
  },
];

export default function Payments() {
  return (
    <section className="section payments-sec">
      <div className="container">
        <div className="payments-grid">
          <div className="payments-left">
            <div className="sec-head reveal">
              <span className="eyebrow">Payments &amp; Delivery</span>
              <h2>
                Flexible Payments.
                <br />
                <span className="u-blue">
                  Reliable Deliveries.
                  <Swoosh />
                </span>
              </h2>
              <p>
                Give customers convenient payment options and keep every
                transaction organized.
              </p>
            </div>

            <div className="pay-illus reveal">
              <img
                src="/images/payments-illustration.jpg"
                alt="Mobile checkout, card payment, delivery parcel, and order tracking illustration"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pay-cards">
            {METHODS.map((m, i) => (
              <article
                className={`pay-card reveal reveal-d${i + 1}`}
                key={m.title}
              >
                <span className="ic">{m.icon}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
