import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { IMAGES } from "../data/content";

const COLS = [
  {
    title: "Explore",
    links: ["Home", "Marketplace", "How It Works", "Features"],
    hrefs: ["#home", "#marketplace", "#how-it-works", "#features"],
  },
  {
    title: "For Business",
    links: ["Become a Reseller", "Become a Supplier", "Help Center", "FAQs"],
    hrefs: ["#how-it-works", "#suppliers", "#faq", "#faq"],
  },
  {
    title: "Support",
    links: ["Contact Us", "Privacy Policy", "Terms & Conditions", "Refund Policy"],
    hrefs: ["#faq", "#faq", "#faq", "#faq"],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-mark"><img src={IMAGES.brandMark} alt="" /></span>
              <span className="logo-word">Resell<b>Hub</b></span>
            </a>
            <p>Your complete platform for smarter reselling and eCommerce growth.</p>
          </div>

          {COLS.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l, i) => (
                <a key={l} href={col.hrefs[i]}>{l}</a>
              ))}
            </div>
          ))}

          <div className="footer-col">
            <h4>Connect With Us</h4>
            <div className="social-list">
              <a href="#home" className="social-link social-fb" aria-label="ResellHub on Facebook">
                <span className="social-ic"><FacebookIcon size={17} /></span>
                <span>Facebook</span>
              </a>
              <a href="#home" className="social-link social-ig" aria-label="ResellHub on Instagram">
                <span className="social-ic"><InstagramIcon size={17} /></span>
                <span>Instagram</span>
              </a>
              <a href="#home" className="social-link social-wa" aria-label="ResellHub on WhatsApp">
                <span className="social-ic"><WhatsAppIcon size={17} /></span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright © 2026 <b>ResellHub</b>. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
