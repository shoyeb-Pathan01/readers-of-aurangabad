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
.ll-opening-book { display:none; }
html:not([data-theme="dark"]) .ll-frontispiece { display:none; }
html:not([data-theme="dark"]) .ll-opening-book {
  display:grid; position:relative; isolation:isolate; place-items:center;
  width:min(100%,30rem); margin-inline:auto; --book-move:2000ms; --book-ease:cubic-bezier(.42,0,.35,1);
}
.ll-book-toggle { position:absolute; inline-size:1px; block-size:1px; opacity:0; }
.ll-book-control {
  position:relative; display:block; width:100%; aspect-ratio:1.22; cursor:pointer;
  perspective:1000px; -webkit-tap-highlight-color:transparent;
}
.ll-book-toggle:focus-visible + .ll-book-control { outline:2px solid var(--ll-focus); outline-offset:5px; border-radius:4px; }
.ll-book-cover,.ll-book-side {
  position:absolute; top:4%; bottom:13%; width:49%; box-sizing:border-box;
  display:grid; place-content:center; justify-items:center; text-align:center;
}
.ll-book-cover {
  z-index:2; left:25.5%; rotate:3deg; transform-origin:left center;
  color:#f6f0e1; background:#0f4c43; border:1px solid #28584c; border-radius:3px 7px 7px 3px;
  box-shadow: .32rem .35rem 0 #d2b789, 0 1.25rem 2rem #382b2840;
  backface-visibility:hidden;
  transition:transform var(--book-move) var(--book-ease),opacity 300ms ease 1050ms;
}
.ll-book-cover .ll-frame { --ll-thread:#c8a354; --ll-gold:#d4af5f; }
.ll-book-cover .ll-volume-logo { width:72%; }
.ll-book-side {
  border:1px solid #c7a87d; box-shadow:0 .8rem 1rem -.5rem #382b2838,inset 0 0 1rem #c7a87d22;
  transition:transform var(--book-move) var(--book-ease),opacity 350ms ease;
  opacity:0; backface-visibility:hidden;
}
.ll-book-left {
  left:1%; transform-origin:right center; transform:rotateY(88deg);
  background:linear-gradient(270deg,#e4d9c8 0,#fffdf8 15%,#fff 100%); border-radius:9px 2px 2px 9px;
}
.ll-book-right {
  right:1%; transform-origin:left center; transform:rotateY(-88deg);
  background:linear-gradient(90deg,#e4d9c8 0,#fffdf8 15%,#fff 100%); border-radius:2px 9px 9px 2px;
}
.ll-book-toggle:checked + .ll-book-control .ll-book-side { transform:rotateY(0deg); opacity:1; }
.ll-book-toggle:checked + .ll-book-control .ll-book-cover { transform:rotateY(-118deg); opacity:0; }
.ll-book-side .ll-frame { inset:8%; }
.ll-book-title { font:600 clamp(1rem,3.8vw,1.65rem)/1.12 var(--font-heading),Georgia,serif; color:#29463a; }
.ll-book-rule { display:block; width:2rem; border-top:1px solid #a48550; margin:0 auto .65rem; }
.ll-book-control-text {
  position:absolute; bottom:0; width:100%; text-align:center;
  font:600 .75rem/1.4 var(--font-ui),Arial,sans-serif; color:var(--ll-link-ink);
}
.ll-book-toggle:checked + .ll-book-control .ll-book-control-text { font-size:0; }
.ll-book-toggle:checked + .ll-book-control .ll-book-control-text::after { content:"Close the book"; font-size:.75rem; }
.ll-book-thought {
  position:absolute; z-index:3; top:45.5%; right:7%; width:36%; margin:0; padding:0; translate:0 -50%;
  font:italic clamp(.8rem,2.15vw,1.15rem)/1.4 var(--font-body),Georgia,serif;
  color:#30241c; text-align:center; pointer-events:none; opacity:0; visibility:hidden;
  transition:opacity 240ms ease,visibility 0ms 240ms;
}
.ll-book-toggle:checked ~ .ll-book-thought { opacity:1; visibility:visible; transition:opacity 420ms ease 1460ms,visibility 0ms 1460ms; }
@media(prefers-reduced-motion:reduce) {
  .ll-opening-book :is(.ll-book-side,.ll-book-cover,.ll-book-thought) { transition:none !important; }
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
        <div className="ll-opening-book">
          <input type="checkbox" id="ll-open-book" className="ll-book-toggle" aria-label="Open or close the book" />
          <label htmlFor="ll-open-book" className="ll-book-control">
            <span className="ll-book-cover" aria-hidden="true">
              <ManuscriptFrame />
              <LogoMark className="ll-volume-logo" sizes="(min-width: 784px) 180px, 36vw" decorative />
            </span>
            <span className="ll-book-side ll-book-left" aria-hidden="true">
              <ManuscriptFrame />
              <span className="ll-book-rule" />
              <span className="ll-book-title">Readers of<br />Aurangabad</span>
            </span>
            <span className="ll-book-side ll-book-right" aria-hidden="true"><ManuscriptFrame /></span>
            <span className="ll-book-control-text">Open the book</span>
          </label>
          <blockquote className="ll-book-thought">“A book gives us a place to begin. A conversation takes us somewhere new.”</blockquote>
        </div>
        <div className="ll-frontispiece" aria-hidden="true">
          <div className="ll-volume">
            <div className="ll-volume-paper"><ManuscriptFrame /></div>
            <div className="ll-volume-face">
              <ManuscriptFrame />
              <div className="ll-imprint">
                <span>A community reading journal</span>
                <LogoMark className="ll-volume-logo" sizes="(min-width: 784px) 196px, 42vw" decorative />
                <i />
              </div>
            </div>
            <div className="ll-volume-leaf" />
            <span className="ll-ribbon" />
          </div>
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
