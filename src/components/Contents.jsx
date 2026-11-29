import { Reveal, SectionHead } from "./Reveal";

const CHAPTERS = [
  "Don't make me think",
  "How we really use the Web",
  "Billboard Design 101",
  "Animal, Vegetable, or Mineral?",
  "Omit needless words",
  "Street signs and Breadcrumbs",
  "The Big Bang Theory of Web Design",
  "The Farmer and the Cowman Should Be Friends",
  "Usability testing on 10 cents a day",
  "Mobile",
  "Usability as common courtesy",
  "Accessibility and you",
  "Guide for the perplexed",
];

export default function Contents() {
  return (
    <section className="contents" id="contents">
      <div className="container">
        <SectionHead
          center
          eyebrow="Inside the book"
          title="Table of Contents"
          sub="Thirteen short chapters. No fluff, no jargon, just what you need to make a site people can actually use."
        />
        <div className="toc">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c} delay={0.04 * (i % 7)}>
              <div className="toc-item">
                <div className="toc-num">{i + 1}</div>
                <span>{c}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
