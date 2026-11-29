import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const PORTRAIT_URL =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=80";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

function MiniBook() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };
  return (
    <motion.div
      className="hero-mini-book"
      initial={{ opacity: 0, y: 24, rotate: -8 }}
      animate={{ opacity: 1, y: 0, rotate: -6 }}
      transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div
        className="book book-mini"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="book-author">Steve Krug</div>
        <div className="book-title">
          <span>DON&rsquo;T</span>
          <span>MAKE ME</span>
          <span>THINK</span>
        </div>
        <div className="book-edition">Revisited</div>
        <div className="book-tag">A Common Sense Approach to Web Usability</div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="hero hero-sevora" id="home" ref={ref}>
      <div className="container">
        <motion.div
          className="hero-card"
          style={{ y }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-grid">
            <div className="hero-copy-col">
              <motion.h1 initial="hidden" animate="show">
                <motion.span className="hero-line hero-line-dark" variants={fadeUp} custom={0}>
                  Keep it simple,
                </motion.span>
                <motion.span className="hero-line hero-line-grey" variants={fadeUp} custom={1}>
                  so you&rsquo;ll keep doing it.
                </motion.span>
              </motion.h1>
              <motion.p className="hero-copy" variants={fadeUp} initial="hidden" animate="show" custom={2}>
                I write short, practical guides to web usability for designers
                and developers who want clear, common-sense answers, not
                another thick textbook.
              </motion.p>
              <motion.div className="hero-byline" variants={fadeUp} initial="hidden" animate="show" custom={3}>
                by <strong>Steve Krug</strong> <span className="hero-stars">★★★★★ 4.8/5</span>
              </motion.div>
              <motion.div className="hero-btns" variants={fadeUp} initial="hidden" animate="show" custom={4}>
                <motion.a className="btn btn-black" href="#buy" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Buy the Book
                </motion.a>
                <motion.a className="btn btn-outline" href="#contents" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Read More
                </motion.a>
              </motion.div>
              <motion.div className="hero-stats" variants={fadeUp} initial="hidden" animate="show" custom={5}>
                <div><b>100k+</b><span>Readers worldwide</span></div>
                <div><b>30yr</b><span>Experience</span></div>
                <div><b>13</b><span>Short chapters</span></div>
              </motion.div>
            </div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {imgOk ? (
                <img
                  src={PORTRAIT_URL}
                  alt="Steve Krug, author and usability consultant"
                  onError={() => setImgOk(false)}
                />
              ) : (
                <div className="hero-visual-fallback" aria-label="Steve Krug monogram">SK</div>
              )}
              <MiniBook />
              <motion.a
                className="hero-glass-card"
                href="#buy"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.02 }}
              >
                <span className="glass-label">Select edition</span>
                <b>Available now</b>
                <span className="glass-copy">
                  Pick paperback, ebook or hardcover and start reading today.
                </span>
                <span className="glass-arrow" aria-hidden="true">↗</span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
