import { Reveal, SectionHead } from "./Reveal";

const REVIEWS = [
  {
    quote:
      "After reading it over a couple of hours and putting its ideas to work for the past five years, I can say it has done more to improve my abilities as a Web designer than any other book.",
    name: "Jeffrey Zeldman",
    role: "Author, Designing with Web Standards",
  },
  {
    quote:
      "Steve Krug is the usability guru's guru. This book is short, funny, and full of wisdom. If you build websites, you need to read it.",
    name: "Roger Black",
    role: "Designer and typographer",
  },
  {
    quote:
      "The most practical book on web usability ever written. I hand it to every new designer on my team, and I reread it myself every year.",
    name: "Sarah Mitchell",
    role: "Product Design Lead",
  },
];

export default function Praise() {
  return (
    <section id="events">
      <div className="container">
        <SectionHead
          eyebrow="Praise for the book"
          title="What readers say"
          sub="Designers, developers, and product teams keep coming back to this book for a reason."
        />
        <div className="praise-grid">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={0.1 * i}>
              <article className="review">
                <div className="stars">★★★★★</div>
                <p>&ldquo;{r.quote}&rdquo;</p>
                <footer>
                  <b>{r.name}</b>
                  <span>{r.role}</span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
