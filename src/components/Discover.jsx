import { Reveal, SectionHead } from "./Reveal";

const PRINCIPLES = [
  {
    n: 1,
    text: "Your primary role should be to share what you know, not to tell people how things should be done.",
    tag: "Krug's First Law",
  },
  {
    n: 2,
    text: "Get rid of half the words on each page, then get rid of half of what's left.",
    tag: "Omit needless words",
  },
  {
    n: 3,
    text: "If you can't make something self-evident, you at least need to make it self-explanatory.",
    tag: "Krug's Second Law",
  },
  {
    n: 4,
    text: "Usability is not a quality that can be spread out to cover a poor design like a layer of peanut butter.",
    tag: "Design first",
  },
  {
    n: 5,
    text: "It doesn't matter how many times I have to click, as long as each click is a mindless, unambiguous choice.",
    tag: "Krug's Third Law",
  },
  {
    n: 6,
    text: "Usability testing on 10 cents a day: test early, test often, and fix what you find.",
    tag: "Test with real people",
  },
];

export default function Discover() {
  return (
    <section className="discover" id="shop">
      <div className="container">
        <SectionHead
          eyebrow="The book"
          title="Discover Book"
          sub="Six ideas from the book that changed how the web gets built. Simple, direct, and still true twenty years on."
        />
        <div className="discover-grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={0.08 * (i % 3)}>
              <article className="principle">
                <div className="principle-num">{p.n}</div>
                <p>&ldquo;{p.text}&rdquo;</p>
                <span>{p.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
