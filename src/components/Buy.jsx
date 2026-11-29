import { motion } from "framer-motion";
import { Reveal, SectionHead } from "./Reveal";

const EDITIONS = [
  {
    name: "eBook",
    price: "$14.99",
    features: ["Instant download", "ePub, PDF and Kindle", "Free updates for life"],
    featured: false,
  },
  {
    name: "Paperback",
    price: "$24.99",
    features: ["3rd edition, 200 pages", "Free shipping in the US", "Signed bookplate included"],
    featured: true,
  },
  {
    name: "Hardcover",
    price: "$34.99",
    features: ["Cloth bound collector edition", "Free shipping worldwide", "Numbered and signed"],
    featured: false,
  },
];

export default function Buy() {
  return (
    <section className="buy" id="buy">
      <div className="container">
        <SectionHead
          center
          eyebrow="Get your copy"
          title="Choose your edition"
          sub="Available now in every format. Pick the one that fits your shelf, or your bag."
        />
        <div className="buy-grid">
          {EDITIONS.map((e, i) => (
            <Reveal key={e.name} delay={0.1 * i}>
              <article className={`edition${e.featured ? " featured" : ""}`}>
                {e.featured && <span className="tag">Most popular</span>}
                <h3>{e.name}</h3>
                <div className="price">
                  {e.price} <small>USD</small>
                </div>
                <ul>
                  {e.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
                <motion.a
                  className="btn btn-red"
                  href="#newsletter"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Buy {e.name}
                </motion.a>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="buy-note">
            30-day money back guarantee. No questions asked.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
