import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  ["Home", "home"],
  ["Shop", "shop"],
  ["About", "about"],
  ["Elements", "contents"],
  ["Pages", "buy"],
  ["Contact", "contact"],
  ["Events", "events"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-wrap${scrolled ? " scrolled" : ""}`}>
      <motion.div className="progress-bar" style={{ scaleX: progress }} />
      <nav className="container nav">
        <a className="logo" href="#top">
          Author<span>.</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(([label, id]) => (
            <li key={label}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="cart-btn" aria-label="Cart">
            🛒
            <span className="cart-count">2</span>
          </button>
          <a className="btn btn-black nav-cta" href="#buy">
            Buy the Book
          </a>
        </div>
      </nav>
    </header>
  );
}
