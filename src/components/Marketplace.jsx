import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Star, Swoosh } from "./icons";
import { PRODUCTS, CATEGORIES } from "../data/content";

const PAGE_SIZE = 4;

export default function Marketplace() {
  const [cat, setCat] = useState("Electronics");
  const [liked, setLiked] = useState({});
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const [page, setPage] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => {
      setIsMobile(e.matches);
      setPage(0);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const shown = PRODUCTS.filter((p) => p.category === cat);
  const pageSize = isMobile ? shown.length || 1 : PAGE_SIZE;
  const pageCount = isMobile ? 1 : Math.ceil(shown.length / pageSize);
  const visibleProducts = isMobile ? shown : shown.slice(page * pageSize, (page + 1) * pageSize);

  const toggleLike = (p) => {
    const nextLiked = !liked[p.id];
    setLiked((s) => ({ ...s, [p.id]: nextLiked }));
    setToast({
      id: Date.now(),
      added: nextLiked,
      text: nextLiked ? `${p.name} added to favourites` : `${p.name} removed from favourites`,
    });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  return (
    <section className="section market-sec" id="marketplace">
      {toast && (
        <div className={`fav-toast${toast.added ? " is-added" : ""}`} role="status" aria-live="polite" key={toast.id}>
          <span className="fav-toast-ic"><Heart /></span>
          <span>{toast.text}</span>
        </div>
      )}
      <div className="container">
        <div className="sec-head reveal">
          <span className="eyebrow">Product Marketplace</span>
          <h2>Discover Products. Find Your <span className="u-blue">Next Best Seller.<Swoosh /></span></h2>
          <p>Browse a growing collection of products across popular categories and start selling what customers love.</p>
        </div>

        <div className="cat-pills reveal" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => { setCat(c); setPage(0); }}>
              {c}
            </button>
          ))}
        </div>

        <div className={`product-grid${visibleProducts.length < pageSize ? " is-short" : ""}`}>
          {shown.length === 0 ? (
            <p className="empty-note">More products in {cat} are coming soon — check back shortly.</p>
          ) : (
            visibleProducts.map((p) => (
              <article className="product-card" key={p.id}>
                <div className="product-media">
                  <span className="product-badge">{p.badge}</span>
                  <button
                    type="button"
                    className={`product-heart${liked[p.id] ? " liked" : ""}`}
                    aria-label={liked[p.id] ? `Remove ${p.name} from favourites` : `Save ${p.name} to favourites`}
                    onClick={() => toggleLike(p)}
                  >
                    <Heart />
                  </button>
                  <img src={p.img} alt={p.alt} loading="lazy" />
                </div>
                <div className="product-body">
                  <span className="product-cat">{p.category}</span>
                  <h3>{p.name}</h3>
                  <span className="product-rating"><Star /> {p.rating} <span>rating</span></span>
                  <div className="product-prices">
                    <span className="w"><small>Wholesale</small><b>Rs{p.wholesale.toLocaleString("en-US")}</b></span>
                    <span className="p"><small>Profit</small><b>Rs{p.profit.toLocaleString("en-US")}</b></span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {pageCount > 1 && (
          <div className="market-carousel-controls" aria-label="Product pages">
            <button type="button" className="market-carousel-arrow" onClick={() => setPage((current) => (current - 1 + pageCount) % pageCount)} aria-label="Previous products">
              <ChevronLeft />
            </button>
            <div className="market-carousel-dots" role="tablist" aria-label="Choose product page">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={page === index ? "on" : ""}
                  onClick={() => setPage(index)}
                  aria-label={`Go to products page ${index + 1}`}
                  aria-current={page === index ? "true" : undefined}
                />
              ))}
            </div>
            <button type="button" className="market-carousel-arrow" onClick={() => setPage((current) => (current + 1) % pageCount)} aria-label="Next products">
              <ChevronRight />
            </button>
          </div>
        )}

        <div className="market-cta reveal">
          <a href="#marketplace" className="btn btn-primary">Explore All Products <ArrowRight /></a>
        </div>
      </div>
    </section>
  );
}
