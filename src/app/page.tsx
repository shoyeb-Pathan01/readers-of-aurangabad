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
