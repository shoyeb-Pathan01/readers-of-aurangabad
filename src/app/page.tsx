import Link from "next/link"
import styles from "@/components/home/journal-cover.module.css"
import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { JourneySection } from "@/components/home/journey-section"
import { TestimonialSection } from "@/components/home/testimonial-section"
import { FeaturedQuoteSection } from "@/components/home/featured-quote-section"
import { FeaturedBookSection } from "@/components/home/featured-book-section"
import { CTASection } from "@/components/home/cta-section"

export default function Home() {
  return (
    <div className={styles.journal}>
      <HeroSection />
      <section className={styles.inside} id="inside-the-journal" aria-labelledby="meetup-heading">
        <div className={styles.meetupCard}>
          <div>
            <p className={styles.eyebrow}>Inside the journal</p>
            <h2 id="meetup-heading">Meet us over a book</h2>
            <p>Our Sundays make room for quiet reading, tea, and conversation. New readers are welcome.</p>
          </div>
          <Link href="/meetups" className={styles.meetupLink}>Explore meetups</Link>
        </div>
      </section>
      <JourneySection />
      <StatsSection />
      <TestimonialSection />
      <FeaturedQuoteSection />
      <FeaturedBookSection />
      <CTASection />
    </div>
  )
}
