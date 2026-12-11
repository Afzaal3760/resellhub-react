import { useState } from "react";
import { ChevronDown, Swoosh } from "./icons";
import { FAQS } from "../data/content";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq-sec" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-left">
            <div className="sec-head reveal">
              <span className="eyebrow">FAQ</span>
              <h2>
                Got Questions?
                <br />
                <span className="u-blue">
                  We&apos;ve Got Answers.
                  <Swoosh />
                </span>
              </h2>
            </div>

            <div className="faq-illus reveal">
              <img
                src="/images/faq-illustration.jpg"
                alt="3D question mark and chat bubble illustration"
                loading="lazy"
              />
            </div>
          </div>

          <div className="faq-list reveal reveal-d1">
            {FAQS.map((f, i) => (
              <div className={`faq-item${open === i ? " open" : ""}`} key={f.q}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {f.q}
                  <span className="chev"><ChevronDown /></span>
                </button>
                <div className="faq-a">
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
