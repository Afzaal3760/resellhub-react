import { useMemo, useState } from "react";
import { Swoosh } from "./icons";
import { IMAGES } from "../data/content";

export default function Calculator() {
  const [wholesale, setWholesale] = useState("1500");
  const [selling, setSelling] = useState("");

  const { profit, margin } = useMemo(() => {
    const w = parseFloat(wholesale);
    const s = parseFloat(selling);
    if (isNaN(w) || isNaN(s) || s <= 0) return { profit: null, margin: null };
    const p = s - w;
    return { profit: p, margin: (p / s) * 100 };
  }, [wholesale, selling]);

  const fmt = (n) =>
    n === null ? "—" : `Rs${Math.round(n).toLocaleString("en-US")}`;

  return (
    <section className="section calc-sec" id="calculator">
      <div className="container calc-grid">
        <div className="calc-copy reveal">
          <span className="calc-badge">
            <img src={IMAGES.calculatorIcon} alt="" />
            Profit Calculator
          </span>
          <h2>Know Your Profit<br />Before <span className="u-blue">You Sell.<Swoosh /></span></h2>
          <p>Set your selling price and instantly see how much you can earn from every product.</p>
          <img
            className="calc-illustration"
            src={IMAGES.profitCalculatorIllustration}
            alt="Calculator, coins and a parcel"
            loading="lazy"
          />
        </div>

        <div className="calc-card-reveal reveal reveal-d1">
          <div className="calc-card">
            <div className="calc-card-title">
              <span className="calc-title-icon"><img src={IMAGES.calculatorIcon} alt="" /></span>
              <h3>Calculate Your Earnings</h3>
            </div>

            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="wholesale">Wholesale Product Price</label>
                <div className="input-wrap">
                  <input
                    id="wholesale"
                    type="number"
                    min="0"
                    value={wholesale}
                    onChange={(e) => setWholesale(e.target.value)}
                  />
                  <span className="prefix">PKR</span>
                </div>
              </div>
              <div className="calc-field">
                <label htmlFor="selling">Selling Price (PKR)</label>
                <div className="input-wrap">
                  <input
                    id="selling"
                    type="number"
                    min="0"
                    placeholder="Enter selling price"
                    value={selling}
                    onChange={(e) => setSelling(e.target.value)}
                  />
                  <span className="prefix">PKR</span>
                </div>
              </div>
            </div>

            <div className="calc-outputs">
              <div className="calc-out">
                <span className="calc-output-icon" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                    <ellipse cx="8" cy="6" rx="5" ry="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M3 6v10c0 1.1 2.2 2 5 2s5-.9 5-2V6M3 10c0 1.1 2.2 2 5 2s5-.9 5-2" stroke="currentColor" strokeWidth="1.8" />
                    <ellipse cx="16" cy="9" rx="5" ry="2" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M11 9v10c0 1.1 2.2 2 5 2s5-.9 5-2V9M11 13c0 1.1 2.2 2 5 2s5-.9 5-2" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <div>
                  <small>Your Profit</small>
                  <b className={profit !== null && profit > 0 ? "green" : ""}>{fmt(profit)}</b>
                </div>
              </div>
              <div className="calc-out">
                <span className="calc-output-icon" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                    <path d="M4 20V12M10 20V7M16 20V4M22 20H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <small>Profit Margin</small>
                  <b className={margin !== null && margin > 0 ? "green" : ""}>
                    {margin === null ? "—" : `${margin.toFixed(1)} %`}
                  </b>
                </div>
              </div>
            </div>
            <p className="calc-note">
              <span aria-hidden="true">ⓘ</span>
              Illustrative calculation before delivery charges, platform fees, returns and other applicable deductions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
