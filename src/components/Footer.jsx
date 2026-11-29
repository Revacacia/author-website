import { useState } from "react";
import { Reveal, SectionHead } from "./Reveal";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <>
      <section className="newsletter" id="newsletter">
        <div className="container">
          <SectionHead
            center
            eyebrow="Stay in touch"
            title="Usability tips, once a month"
            sub="Short, practical notes on making things easier to use. No spam, no noise, unsubscribe anytime."
          />
          <Reveal delay={0.15}>
            {done ? (
              <p style={{ marginTop: 32, fontSize: 18 }}>
                ✓ Thanks, you are on the list. Talk soon.
              </p>
            ) : (
              <form onSubmit={subscribe}>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                />
                <button className="btn btn-red" type="submit">
                  Subscribe
                </button>
              </form>
            )}
            <p className="fine">Join 8,000+ designers and developers.</p>
          </Reveal>
        </div>
      </section>

      <footer id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="logo" href="#top">
                Author<span>.</span>
              </a>
              <p>
                Steve Krug writes about web usability in plain language, so
                anyone can build a site people love to use.
              </p>
            </div>
            <div className="footer-links">
              <div>
                <h4>Explore</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#shop">The Book</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#contents">Contents</a></li>
                </ul>
              </div>
              <div>
                <h4>More</h4>
                <ul>
                  <li><a href="#buy">Buy the Book</a></li>
                  <li><a href="#events">Praise</a></li>
                  <li><a href="#newsletter">Newsletter</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Steve Krug. All rights reserved.</span>
            <span>Don&rsquo;t Make Me Think, Revisited. 3rd Edition.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
