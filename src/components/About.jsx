import { useState } from "react";
import { Reveal, SectionHead } from "./Reveal";

const PORTRAIT_URL =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80";

export default function About() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="about">
      <div className="container about-grid">
        <Reveal>
          <div className="portrait-wrap">
            <div className="portrait-arch" />
            {imgOk ? (
              <img
                src={PORTRAIT_URL}
                alt="Steve Krug, author and usability consultant"
                loading="lazy"
                onError={() => setImgOk(false)}
              />
            ) : (
              <div className="portrait-fallback" aria-label="Steve Krug monogram">
                SK
              </div>
            )}
            <div className="portrait-caption">
              <b>Steve Krug</b>
              Usability consultant since 1989
            </div>
          </div>
        </Reveal>
        <div className="about-copy">
          <SectionHead eyebrow="About the author" title="Steve Krug" />
          <Reveal delay={0.1}>
            <p>
              <strong>Steve Krug is a usability consultant</strong> who has been
              helping companies make their websites easier to use for more than
              thirty years. He has worked with clients including Apple, Bloomberg,
              Lexus, NPR, and the International Monetary Fund.
            </p>
            <p>
              His first book, Don&rsquo;t Make Me Think, has sold hundreds of
              thousands of copies and is widely regarded as one of the most
              readable books ever written about web design. The revised edition
              brings the same plain-spoken advice up to date for mobile, and
              for a web that is now part of everyday life.
            </p>
            <p>
              When he is not testing websites with real users, Steve lives in
              Chestnut Hill, Massachusetts, and teaches workshops on usability
              testing that anyone can run, on almost any budget.
            </p>
            <div className="signature">Steve Krug</div>
            <div className="signature-role">Author</div>
            <div className="about-facts">
              <div><b>30+</b><span>Years in usability</span></div>
              <div><b>3</b><span>Books published</span></div>
              <div><b>500+</b><span>Usability tests run</span></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
