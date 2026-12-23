import Link from "next/link"
import { ArrowDown, BookOpen, CalendarDays, MessageCircle, Search, Users } from "lucide-react"
import { READING_JOURNEY_STEPS } from "@/lib/constants"
import { LogoMark } from "@/lib/mughal-patterns"
import { LibraryCard, LibraryHeading, LibraryLink, ManuscriptFrame } from "@/components/library/primitives"
import { HomeMotion } from "@/components/library/home-motion"
import { QuoteShelf } from "@/components/library/quote-shelf"
import { stats, testimonials } from "@/components/library/home-content"

const journeyIcons = [Search, Users, BookOpen, MessageCircle]

export default function Home() {
  return (
    <div className="ll-home">
      <HomeMotion />
      <style>{`


@media (max-width: 63.99rem) {
  html .ll-home { padding-top:5.25rem; }
  html .ll-hero { gap:clamp(.85rem, 2.7vw, 1.6rem); padding-block-end:clamp(1.65rem, 4vw, 2.7rem); }
  html .ll-hero-copy, html .ll-frontispiece { min-inline-size:0; }
  html .ll-hero-copy h1 { font-size:clamp(2.48rem, 7.1vw, 5rem); line-height:.94; overflow-wrap:anywhere; }
  html .ll-hero-copy .ll-intro { font-size:1rem; line-height:1.55; }
  html .ll-home, html .ll-hero-copy h1 { animation:none; }
}
@media (max-width: 44.99rem) {
  html .ll-hero { gap:.75rem; }
  html .ll-hero-copy h1 { font-size:clamp(2.42rem, 9.75vw, 4.5rem); }
  html .ll-hero-copy .ll-tagline { font-size:clamp(1.06rem, 4vw, 1.3rem); }
  html .ll-frontispiece { padding:.35rem 0 1.05rem; }
  html .ll-volume { width:min(73%, 16.5rem); }
  html .ll-quill-toggle:checked ~ .ll-volume { transform:translateX(23%) scale(.72); }
  html .ll-quill-quote, html .ll-quill-travel { font-size:clamp(.85rem,3.9vw,1.03rem); }
  html .ll-quill-hit { inset:.3rem 6% .3rem; }
  html .ll-quill-hit span {
    inset:auto 0 0; width:max-content; margin-inline:auto; z-index:1;
    padding:.32rem .64rem; border:1px solid var(--ll-edge); border-radius:999px;
    background:var(--ll-paper); color:var(--ll-link-ink);
  }
}
@media (min-width: 45rem) and (max-width: 63.99rem) {
  html .ll-hero { grid-template-columns:minmax(0, 1.12fr) minmax(0,.88fr); }
  html .ll-volume { width:min(76%, 19rem); }
  html .ll-quill-toggle:checked ~ .ll-volume { transform:translateX(26%) scale(.72); }
}

/* Prevent rotated book surfaces from expanding the scrollable page width. */
html .ll-home { overflow-x:clip; }
/* Use the available first screen for the book, not empty space over it. */
html .ll-home { padding-top:5.7rem; }
html .ll-hero { padding-block-start:clamp(.45rem, .8vw, .95rem); }

/* Open only: show the reverse side of the original cover as a facing page. */
.ll-quill-verso { display:none; }
html .ll-volume {
  transition:transform 1800ms cubic-bezier(.4,0,.24,1);
}
html .ll-quill-toggle:checked ~ .ll-volume {
  transform:translateX(24%) scale(.84);
}
html .ll-quill-verso {
  display:block; position:absolute; z-index:2; top:1%; bottom:1%; left:5%; width:80%;
  transform-origin:left center; transform:rotate(4deg) rotateY(0deg);
  transform-style:preserve-3d; pointer-events:none;
  transition:transform 1800ms cubic-bezier(.4,0,.24,1);
}
html .ll-quill-toggle:checked ~ .ll-volume .ll-quill-verso {
  transform:rotate(4deg) rotateY(-166deg);
}
.ll-quill-verso-page {
  position:absolute; inset:0; transform:rotateY(180deg); backface-visibility:hidden;
  background:linear-gradient(270deg,#e5d7be,#fffdf8 18%,#fffdf9);
  border:1px solid #c9ae76; border-radius:5px 1px 1px 5px;
  box-shadow:0 .75rem 1.1rem -.6rem #362c255e;
}
.ll-quill-verso-page .ll-frame { inset:7%; }
@media(max-width: 650px) {
  html .ll-quill-toggle:checked ~ .ll-volume { transform:translateX(23%) scale(.69); }
}
@media(prefers-reduced-motion:reduce) {
  html :is(.ll-quill-verso,.ll-volume) { transition:none; }
}

/* The original book remains the closed state, unmodified in size or artwork. */
.ll-quill-toggle,.ll-quill-spread,.ll-quill-hit { display:none; }
html .ll-quill-toggle { display:block; position:absolute; width:1px; height:1px; opacity:0; }
html .ll-quill-hit { display:block; position:absolute; z-index:4; inset:.6rem 11% 1rem; cursor:pointer; border-radius:6px; }
.ll-quill-hit span { position:absolute; inset:auto 0 -.46rem; text-align:center; font:600 .72rem/1.3 var(--font-ui),Arial,sans-serif; color:var(--ll-link-ink); }
.ll-quill-hit .ll-quill-close-label,.ll-quill-toggle:checked ~ .ll-quill-hit .ll-quill-open-label { display:none; }
.ll-quill-toggle:checked ~ .ll-quill-hit .ll-quill-close-label { display:block; }
.ll-quill-toggle:focus-visible ~ .ll-quill-hit { outline:2px solid var(--ll-focus); outline-offset:6px; }

html .ll-quill-toggle:checked ~ .ll-volume .ll-quill-spread,
html .ll-frontispiece[data-quill-written] .ll-quill-spread {
  display:block;
}
.ll-quill-spread { position:absolute; inset:10% 11% 12% 15%; z-index:1; }
html .ll-volume-face {
  transform-origin:5% center;
  backface-visibility:hidden;
  transition:transform 1800ms cubic-bezier(.4,0,.24,1);
}
html .ll-quill-toggle:checked ~ .ll-volume .ll-volume-face { transform:rotate(4deg) rotateY(-166deg); }
html .ll-cover-opening .ll-volume-leaf { animation:none; }
.ll-quill-quote {
  position:absolute; z-index:1; inset:43% 8% auto 13%; margin:0; line-height:1.4;
  font-family:var(--font-heading),Georgia,serif; font-style:italic; font-size:clamp(.62rem,2.35vw,1.32rem);
}
.ll-quill-line { display:block; width:max-content; max-width:100%; clip-path:inset(0 100% 0 0); }
.ll-quill-toggle:checked ~ .ll-volume .ll-quill-first { animation:ll-quill-ink 620ms linear 1.35s both; }
.ll-quill-toggle:checked ~ .ll-volume .ll-quill-second { animation:ll-quill-ink 740ms linear 2.10s both; }
@keyframes ll-quill-ink { to { clip-path:inset(0); } }
.ll-quill-travel { position:absolute; z-index:2; inset:43% 14% auto 13%; height:2.8em; opacity:0; font-size:clamp(.62rem,2.35vw,1.32rem); }
.ll-quill-pen { position:absolute; width:clamp(1.4rem,5vw,2.75rem); height:auto; left:0; top:0; translate:-3% -82%; }
.ll-quill-toggle:checked ~ .ll-volume .ll-quill-travel { animation:ll-quill-write 1.65s linear 1.30s both; }
@keyframes ll-quill-write {
  0% { opacity:0; transform:translate(0,0); }
  6% { opacity:1; transform:translate(0,0); }
  41% { opacity:1; transform:translate(61%,.03em) rotate(4deg); }
  50% { opacity:1; transform:translate(0,1.4em); }
  93% { opacity:1; transform:translate(80%,1.43em) rotate(4deg); }
  100% { opacity:0; transform:translate(84%,1.12em); }
}
.ll-frontispiece[data-quill-written] .ll-volume .ll-quill-line { clip-path:none; animation:none; }
@media(prefers-reduced-motion:reduce) {
  .ll-volume-face { transition:none!important; }
  .ll-quill-toggle:checked ~ .ll-volume .ll-quill-line { animation:none; clip-path:none; }
  .ll-quill-toggle:checked ~ .ll-volume .ll-quill-travel { animation:none; }
}
`}</style>
      <section className="ll-hero ll-shell" aria-labelledby="readers-title">
        <div className="ll-hero-copy">
          <p className="ll-label"><span aria-hidden="true" />A reading community in Aurangabad</p>
          <h1 id="readers-title">Readers of <em>Aurangabad</em></h1>
          <p className="ll-tagline">Bring a book. Find your people.</p>
          <p className="ll-intro">A little quiet reading, a cup of tea, and good conversation. Everyone is welcome.</p>
          <div className="ll-actions">
            <LibraryLink href="/meetups" solid>See meetup details</LibraryLink>
            <Link href="#inside-the-journal" className="ll-link"><span>Turn the page</span><ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="ll-frontispiece">
          <input type="checkbox" className="ll-quill-toggle" id="ll-quill-toggle" aria-label="Open or close the Readers of Aurangabad book" aria-controls="ll-quill-pages" />
          <div className="ll-volume">
            <div className="ll-volume-paper">
              <ManuscriptFrame />
              <div className="ll-quill-spread" id="ll-quill-pages">
                <blockquote className="ll-quill-quote">
                  <span className="ll-quill-line ll-quill-first">Bring a book.</span>
                  <span className="ll-quill-line ll-quill-second">Find your people.</span>
                </blockquote>
                <div className="ll-quill-travel"><svg className="ll-quill-pen" viewBox="0 0 64 76" aria-hidden="true" focusable="false">
                  <path d="M12 61C20 42 22 31 31 20 39 10 48 5 60 3c-1 8-4 15-8 21l-6 2 3 2c-5 7-10 13-16 17l-5-1 1 4-14 13Z" fill="#c99b54" stroke="#79542c" strokeWidth="1.2"/>
                  <path d="M12 61C26 43 46 18 60 3M23 44l1-11m8 2 10-3m-3-8 2-9m7 6 8-4" fill="none" stroke="#76502d" strokeWidth="1.2" strokeLinecap="round"/>
                  <path d="m13 57 5 4-9 11-7 2 2-7Z" fill="#ad7838" stroke="#654324" strokeWidth="1.1"/>
                  <path d="m2 74 7-8" fill="none" stroke="#654324" strokeWidth="1.1"/>
                </svg></div>
              </div>
            </div>
            <div className="ll-quill-verso" aria-hidden="true">
              <div className="ll-quill-verso-page"><ManuscriptFrame /></div>
            </div>
            <div className="ll-volume-face" aria-hidden="true">
              <ManuscriptFrame />
              <div className="ll-imprint">
                <span>A community reading journal</span>
                <LogoMark className="ll-volume-logo" sizes="(max-width: 448px) 136px, (max-width: 719px) 158px, (max-width: 1023px) 165px, 196px" decorative />
                <i />
              </div>
            </div>
            <div className="ll-volume-leaf" />
            <span className="ll-ribbon" />
          </div>
          <label className="ll-quill-hit" htmlFor="ll-quill-toggle">
            <span className="ll-quill-open-label">Open the book</span>
            <span className="ll-quill-close-label">Close the book</span>
          </label>
        </div>
      </section>

      <div className="ll-shell">
        <section id="inside-the-journal" className="ll-meetup" aria-labelledby="meetup-heading" data-ll-reveal>
          <CalendarDays size={22} aria-hidden="true" />
          <div>
            <p className="ll-label">Inside the journal</p>
            <h2 id="meetup-heading">Meet us over a book</h2>
            <p>Our Sundays make room for quiet reading, tea, and conversation. New readers are welcome.</p>
          </div>
          <LibraryLink href="/meetups">Explore meetups</LibraryLink>
        </section>

        <section className="ll-section" aria-labelledby="journey-heading">
          <LibraryHeading id="journey-heading" title="The Reading Journey" subtitle="Discover → Meet → Read → Reflect — a simple rhythm that creates connection." />
          <ol className="ll-grid ll-grid-four">
            {READING_JOURNEY_STEPS.map((step, index) => {
              const Icon = journeyIcons[index]
              return (
                <li key={step.title}>
                  <LibraryCard>
                    <div className="ll-index"><span>0{step.step}</span><Icon size={18} aria-hidden="true" /></div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </LibraryCard>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="ll-section ll-reach" aria-labelledby="reach-heading">
          <LibraryHeading id="reach-heading" title="Our Reach" subtitle="Growing one Sunday at a time" />
          <dl className="ll-stats">
            {stats.map((stat) => (
              <div key={stat.label} data-ll-reveal><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
            ))}
          </dl>
        </section>

        <div className="ll-shelves ll-section">
          <section aria-labelledby="featured-heading">
            <LibraryHeading id="featured-heading" title="Featured Book" subtitle="A community-recommended read" />
            <LibraryCard featured className="ll-featured">
              <p className="ll-label">Community Pick</p>
              <h3>The Alchemist</h3>
              <p className="ll-byline">by Paulo Coelho <span className="ll-rating" aria-label="Rated 4 out of 5">4/5</span></p>
              <p>A beautifully simple story about following your dreams and listening to your heart. Recommended by our community for its universal wisdom.</p>
              <p className="ll-tags"><span>Fiction</span><span>Easy Read</span></p>
              <LibraryLink href="/books">Browse All Books</LibraryLink>
            </LibraryCard>
          </section>
          <QuoteShelf />
        </div>

        <section className="ll-section" aria-labelledby="voices-heading">
          <LibraryHeading id="voices-heading" title="Voices from the Community" subtitle="What our members say about their experience" />
          <div className="ll-grid ll-grid-three">
            {testimonials.map((item) => (
              <LibraryCard key={item.name} className="ll-testimonial">
                <figure>
                  <blockquote>“{item.quote}”</blockquote>
                  <figcaption>{item.name}<span>{item.role}</span></figcaption>
                </figure>
              </LibraryCard>
            ))}
          </div>
          <div className="ll-more"><LibraryLink href="/community">More Reviews</LibraryLink></div>
        </section>

        <section className="ll-cta" aria-labelledby="join-heading">
          <ManuscriptFrame />
          <LibraryHeading id="join-heading" title="Ready to Join Us?" subtitle="Bring a book, bring a friend (or just yourself). Tea and conversations are on us." />
          <div className="ll-actions">
            <LibraryLink href="/meetups" solid>Find the Next Meetup</LibraryLink>
            <LibraryLink href="/contact">Say Hello</LibraryLink>
          </div>
        </section>
      </div>
    </div>
  )
}
