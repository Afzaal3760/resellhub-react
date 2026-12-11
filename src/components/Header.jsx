import { useEffect, useState } from "react";
import { ArrowRight, FlagPK, MenuIcon, CloseIcon } from "./icons";
import { IMAGES } from "../data/content";

const NAV = [
  { label: "Home", href: "#home", active: true },
  { label: "Products", href: "#marketplace" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Resellers", href: "#resellers" },
  { label: "For Suppliers", href: "#suppliers" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#home" className="logo" aria-label="ResellHub home">
          <span className="logo-mark"><img src={IMAGES.brandMark} alt="" /></span>
          <span className="logo-word">Resell<b>Hub</b></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV.map((item) => (
            <a key={item.label} href={item.href} className={item.active ? "active" : ""}>{item.label}</a>
          ))}
        </nav>

        <div className="header-right">
          <button type="button" className="header-select" aria-label="Currency: PKR">
            <FlagPK /> PKR (Rs)
          </button>
          <button type="button" className="header-select" aria-label="Language">
            English / اردو
          </button>
          <a href="#marketplace" className="btn btn-outline btn-sm">Login</a>
          <a href="#how-it-works" className="btn btn-primary btn-sm">Get Started <ArrowRight size={16} /></a>
          <button type="button" className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV.map((item) => (
          <a key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
        <div className="mobile-cta">
          <a href="#marketplace" className="btn btn-outline btn-sm">Login</a>
          <a href="#how-it-works" className="btn btn-primary btn-sm">Get Started</a>
        </div>
      </div>
    </header>
  );
}
