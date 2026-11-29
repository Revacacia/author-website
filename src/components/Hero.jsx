import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

const HEADLINE_LINES = [
  { text: "Keep it simple,", cls: "" },
  { text: "so you'll keep", cls: "" },
  { text: "doing it.", cls: "hero-line-gold" },
];

const PARTICLES = [
  { left: "8%", top: "22%", size: 5, delay: 0, duration: 7 },
  { left: "18%", top: "68%", size: 3, delay: 1.2, duration: 9 },
  { left: "46%", top: "14%", size: 4, delay: 0.6, duration: 8 },
  { left: "62%", top: "78%", size: 3, delay: 2, duration: 10 },
  { left: "82%", top: "26%", size: 5, delay: 0.3, duration: 7.5 },
  { left: "92%", top: "62%", size: 3, delay: 1.6, duration: 9.5 },
];

function BookCover() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 10, y: px * 14 });
  };

  return (
    <motion.div
      ref={ref}
      className="book-stage"
      style={{ y, rotate, scale }}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="book-halo" aria-hidden="true" />
      <div className="book-spotlight" aria-hidden="true" />
      <motion.div
        className="book-float"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div
          className="book"
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div className="book-author">Steve Krug</div>
          <div className="book-title">
            <span>DON&rsquo;T</span>
            <span>MAKE ME</span>
            <span>THINK</span>
          </div>
          <div className="book-edition">Revisited</div>
          <div className="book-figure">
            <span className="stick" role="img" aria-label="Thinking person">
              🤔
            </span>
          </div>
          <div className="book-tag">
            A Common Sense Approach to Web Usability
          </div>
        </div>
        <div className="book-reflection" aria-hidden="true" />
      </motion.div>
      <motion.div
        className="seal"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 200, damping: 14 }}
      >
        <b>3rd</b>
        Edition
        <span>★ ★ ★ ★ ★</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="hero hero-cinematic" id="home">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-glow hero-glow-red" />
        <div className="hero-glow hero-glow-gold" />
        <div className="hero-vignette" />
        <div className="hero-grain" />
        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="hero-particle"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -18, 0], opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="container hero-grid">
        <div className="hero-copy-col">
          <motion.p className="eyebrow hero-eyebrow" variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="eyebrow-line" /> The classic guide to web usability
          </motion.p>
          <motion.h1 initial="hidden" animate="show">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line.text} className="hero-line-mask">
                <motion.span
                  className={`hero-line ${line.cls}`}
                  variants={fadeUp}
                  custom={1 + i}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.p className="hero-byline" variants={fadeUp} initial="hidden" animate="show" custom={4}>
            by <strong>Steve Krug</strong>
          </motion.p>
          <motion.div className="stars" variants={fadeUp} initial="hidden" animate="show" custom={5}>
            ★★★★★ <small>4.8 out of 5 from 12,400 readers</small>
          </motion.div>
          <motion.p className="hero-copy" variants={fadeUp} initial="hidden" animate="show" custom={6}>
            The book that taught a generation of designers and developers to
            stop overthinking the web. Short, funny, and full of common sense
            you can use on your very next project.
          </motion.p>
          <motion.div className="hero-btns" variants={fadeUp} initial="hidden" animate="show" custom={7}>
            <motion.a className="btn btn-red" href="#buy" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Buy Now
            </motion.a>
            <motion.a className="btn btn-outline btn-outline-light" href="#contents" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Read More
            </motion.a>
          </motion.div>
          <motion.div className="hero-badges" variants={fadeUp} initial="hidden" animate="show" custom={8}>
            <span className="award">🏆 Best Seller</span>
            <span className="award">📚 3rd Edition</span>
            <span className="award">🌍 20+ Languages</span>
          </motion.div>
          <motion.div className="hero-stats" variants={fadeUp} initial="hidden" animate="show" custom={9}>
            <div><b>100k+</b><span>Readers worldwide</span></div>
            <div><b>13</b><span>Short chapters</span></div>
            <div><b>200+</b><span>Pages of common sense</span></div>
          </motion.div>
        </div>
        <BookCover />
      </div>

      <motion.a
        className="hero-scroll-cue"
        href="#shop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label="Scroll to discover the book"
      >
        <span>Scroll to discover</span>
        <span className="scroll-line"><span /></span>
      </motion.a>

      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          <span>Don&rsquo;t make me think</span><i>✦</i>
          <span>Omit needless words</span><i>✦</i>
          <span>Keep it simple</span><i>✦</i>
          <span>Design for scanning</span><i>✦</i>
          <span>Don&rsquo;t make me think</span><i>✦</i>
          <span>Omit needless words</span><i>✦</i>
          <span>Keep it simple</span><i>✦</i>
          <span>Design for scanning</span><i>✦</i>
        </div>
      </div>
    </section>
  );
}
