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

function BookCover() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  return (
    <motion.div
      ref={ref}
      className="book-stage"
      style={{ y, rotate }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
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
      </motion.div>
      <motion.div
        className="seal"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 14 }}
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
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <motion.p className="eyebrow" variants={fadeUp} initial="hidden" animate="show" custom={0}>
            The classic guide to web usability
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}>
            Keep it simple, <em>so you&rsquo;ll keep doing it.</em>
          </motion.h1>
          <motion.p className="hero-byline" variants={fadeUp} initial="hidden" animate="show" custom={2}>
            by <strong>Steve Krug</strong>
          </motion.p>
          <motion.div className="stars" variants={fadeUp} initial="hidden" animate="show" custom={3}>
            ★★★★★ <small>4.8 out of 5 from 12,400 readers</small>
          </motion.div>
          <motion.p className="hero-copy" variants={fadeUp} initial="hidden" animate="show" custom={4}>
            The book that taught a generation of designers and developers to
            stop overthinking the web. Short, funny, and full of common sense
            you can use on your very next project.
          </motion.p>
          <motion.div className="hero-btns" variants={fadeUp} initial="hidden" animate="show" custom={5}>
            <motion.a className="btn btn-red" href="#buy" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Buy Now
            </motion.a>
            <motion.a className="btn btn-outline" href="#contents" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Read More
            </motion.a>
          </motion.div>
          <motion.div className="hero-badges" variants={fadeUp} initial="hidden" animate="show" custom={6}>
            <span className="award">🏆 Best Seller</span>
            <span className="award">📚 3rd Edition</span>
            <span className="award">🌍 20+ Languages</span>
          </motion.div>
          <motion.div className="hero-stats" variants={fadeUp} initial="hidden" animate="show" custom={7}>
            <div><b>100k+</b><span>Readers worldwide</span></div>
            <div><b>13</b><span>Short chapters</span></div>
            <div><b>200+</b><span>Pages of common sense</span></div>
          </motion.div>
        </div>
        <BookCover />
      </div>
    </section>
  );
}
