import { useEffect, useState } from "react";
import { ArrowRight, MenuIcon, CloseIcon } from "./icons";
import { IMAGES } from "../data/content";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#marketplace" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Resellers", href: "#resellers" },
  { label: "For Suppliers", href: "#suppliers" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 140;
      let current = "#home";
      for (const item of NAV) {
        const el = document.querySelector(item.href);
        if (el && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#home" className="logo" aria-label="ResellHub home">
            <span className="logo-mark"><img src={IMAGES.brandMark} alt="" /></span>
            <span className="logo-word">Resell<b>Hub</b></span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={activeHref === item.href ? "active" : ""}
                onClick={() => setActiveHref(item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-right">
            <a href="#how-it-works" className="btn btn-primary btn-sm header-cta">Get Started <ArrowRight size={16} /></a>
            <button type="button" className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {open && <div className="mobile-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside className={`mobile-menu${open ? " open" : ""}`} aria-label="Mobile navigation">
        <div className="mobile-menu-head">
          <span className="logo-word">Resell<b>Hub</b></span>
          <button type="button" className="mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        {NAV.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={activeHref === item.href ? "active" : ""}
            onClick={() => {
              setActiveHref(item.href);
              setOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
        <a href="#how-it-works" className="btn btn-primary btn-sm mobile-cta" onClick={() => setOpen(false)}>
          Get Started <ArrowRight size={16} />
        </a>
      </aside>
    </>
  );
}
