import { useState } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

const BENEFITS = [
  { title: "No Inventory Required", art: "/benefits/no-inventory.png", alt: "Open blue box with no inventory symbol" },
  { title: "Zero Warehouse Hassle", art: "/benefits/warehouse.png", alt: "Blue warehouse with organized stock" },
  { title: "Nationwide Delivery", art: "/benefits/delivery.png", alt: "Blue delivery truck with location pin" },
  { title: "Easy COD Payments", art: "/benefits/cod.png", alt: "Cash on delivery payment card" },
];

export default function Benefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = BENEFITS.map((_, index) => BENEFITS[(index + activeIndex) % BENEFITS.length]);
  const previous = () => setActiveIndex((index) => (index - 1 + BENEFITS.length) % BENEFITS.length);
  const next = () => setActiveIndex((index) => (index + 1) % BENEFITS.length);

  return (
    <section className="section benefits-sec">
      <svg className="benefit-waves" viewBox="0 0 1440 512" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 190C115 68 236 54 358 54c121 0 227 70 366-24M795 512c189-10 370-38 502-142 70-55 119-121 143-190" />
        <path d="M0 201C118 82 236 68 358 68c121 0 228 68 366-24M804 512c188-11 360-42 489-143 70-55 120-119 147-190" />
      </svg>
      <div className="container">
        <div className="benefits-carousel">
          <button type="button" className="benefit-arrow prev" onClick={previous} aria-label="Previous benefit">
            <ChevronLeft />
          </button>
          <div className="benefits-track" key={activeIndex}>
            {items.map((benefit, index) => (
              <article className="benefit-card" key={benefit.title} style={{ animationDelay: `${index * 70}ms` }}>
                <div className="benefit-illus">
                  <img src={benefit.art} alt={benefit.alt} />
                </div>
                <h3>{benefit.title}</h3>
              </article>
            ))}
          </div>
          <button type="button" className="benefit-arrow next" onClick={next} aria-label="Next benefit">
            <ChevronRight />
          </button>
        </div>
        <div className="carousel-dots" aria-label="Choose a benefit">
          {BENEFITS.map((benefit, index) => (
            <button
              key={benefit.title}
              type="button"
              className={activeIndex === index ? "on" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${benefit.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
