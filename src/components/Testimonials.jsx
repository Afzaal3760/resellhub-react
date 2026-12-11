import { useEffect, useState } from "react";
import { Star } from "./icons";

const TESTIMONIALS = [
  {
    name: "Ayesha Khan",
    role: "Reseller",
    img: "/images/ayesha-khan.png",
    text: "I started my online business without investing in inventory. The product selection and order management make everything much easier.",
  },
  {
    name: "Ahmed Raza",
    role: "Supplier",
    img: "/images/ahmed-raza.png",
    text: "Managing products and reaching new customers has become much more convenient through one platform.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section test-sec">
      <div className="container">
        <div className="sec-head reveal">
          <span className="eyebrow">Testimonials</span>
          <h2>
            Real Opportunities.
            <br />
            <span className="u-blue">
              Better Business Experiences.
            </span>
          </h2>
          <p>
            Demo testimonials — replace with genuine customer feedback before
            launch.
          </p>
        </div>

        <div className="test-slider reveal">
          <div
            className="test-track"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {TESTIMONIALS.map((t) => (
              <div className="test-slide" key={t.name}>
                <article className="test-card">
                  <div className="test-top">
                    <img
                      className="test-avatar"
                      src={t.img}
                      alt={`Portrait of ${t.name}`}
                      loading="lazy"
                    />
                    <div className="test-meta">
                      <b>{t.name}</b>
                      <span className="test-role">{t.role}</span>
                      <div className="test-stars" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} />
                        ))}
                      </div>
                    </div>
                    <span className="test-quote-mark" aria-hidden="true">
                      ”
                    </span>
                  </div>
                  <p className="test-text">“{t.text}”</p>
                </article>
              </div>
            ))}
          </div>

          <div className="test-dots" role="tablist" aria-label="Testimonial slides">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                className={active === i ? "on" : ""}
                aria-label={`Show testimonial from ${t.name}`}
                aria-selected={active === i}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
