import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import { LogoMark } from "@/lib/mughal-patterns"
import styles from "./journal-cover.module.css"

function HeritageFrame() {
  return (
    <svg className={styles.arch} viewBox="0 0 900 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <pattern id="cover-jali" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M14 0 28 14 14 28 0 14Z M1 1h26v26H1Z" stroke="currentColor" strokeWidth=".65" />
          <circle cx="14" cy="14" r="2.2" stroke="currentColor" strokeWidth=".65" />
        </pattern>
      </defs>
      <path d="M25 442V88h115V62h64v26h108m563 354V88H760V62h-64v26H588" stroke="currentColor" />
      <path d="M38 412V109h93v303zm731 0V109h93v303z" fill="url(#cover-jali)" opacity=".53" stroke="currentColor" />
      <path d="M154 444V234c0-67 22-97 60-108 26-9 36-27 42-47 42 3 61-11 71-42 44-1 82-10 123-30 41 20 79 29 123 30 10 31 29 45 71 42 6 20 16 38 42 47 38 11 60 41 60 108v210" stroke="currentColor" strokeWidth="1.7" />
      <path d="M169 444V234c0-60 20-84 52-94 26-8 40-26 46-47 39 1 59-12 72-42 42-1 73-10 111-28 38 18 69 27 111 28 13 30 33 43 72 42 6 21 20 39 46 47 32 10 52 34 52 94v210" stroke="currentColor" opacity=".48" />
      <path d="M113 441h209c57 0 96 13 128 38 32-25 71-38 128-38h209M113 450h209c57 0 96 14 128 40 32-26 71-40 128-40h209" stroke="currentColor" />
      <path d="M124 462h197c58 0 98 16 129 40 31-24 71-40 129-40h197" stroke="currentColor" opacity=".5" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="readers-title">
      <div className={styles.book}>
        <HeritageFrame />
        <div className={styles.titlePage}>
          <p className={styles.eyebrow}>A reading community in Aurangabad</p>
          <LogoMark className={styles.seal} sizes="(min-width: 768px) 116px, 84px" decorative />
          <h1 className={styles.title} id="readers-title">Readers of<br />Aurangabad</h1>
          <p className={styles.tagline}>Bring a book. Find your people.</p>
          <p className={styles.intro}>A little quiet reading, a cup of tea, and good conversation. Everyone is welcome.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/meetups">
              See meetup details <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className={styles.secondary} href="#inside-the-journal">
              Turn the page <ArrowDown size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.openingCover} aria-hidden="true">
          <div className={styles.coverFrame}>
            <span>Readers of<br />Aurangabad</span>
            <small>A community reading journal</small>
          </div>
        </div>
      </div>
    </section>
  )
}
