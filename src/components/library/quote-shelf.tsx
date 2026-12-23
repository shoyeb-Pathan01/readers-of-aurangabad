"use client"

import { useEffect, useState } from "react"
import { LibraryCard, LibraryHeading } from "./primitives"

const quotes = [
  { text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.", author: "George R.R. Martin" },
  { text: "Books are a uniquely portable magic.", author: "Stephen King" },
  { text: "The only thing you absolutely have to know is the location of the library.", author: "Albert Einstein" },
  { text: "Reading is to the mind what exercise is to the body.", author: "Joseph Addison" },
  { text: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
]

export function QuoteShelf() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (paused || interacting || motion.matches) return
    const timer = window.setInterval(() => {
      if (!document.hidden && !motion.matches) setIndex((previous) => (previous + 1) % quotes.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [paused, interacting])

  const quote = quotes[index]
  return (
    <section aria-labelledby="quote-heading" className="ll-quote">
      <LibraryHeading id="quote-heading" title="A Moment with Books" subtitle="Words that inspire our reading journey" />
      <LibraryCard className="ll-quote-card">
        <figure aria-live={paused || interacting ? "polite" : "off"}>
          <blockquote key={index}>“{quote.text}”</blockquote>
          <figcaption>{quote.author}</figcaption>
        </figure>
        <div className="ll-quote-controls" onFocus={() => setInteracting(true)} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false)
        }}>
          {quotes.map((item, i) => (
            <button key={item.author} type="button" className="ll-quote-button" aria-label={`Show quote ${i + 1}`} aria-pressed={i === index} onClick={() => setIndex(i)}>{i + 1}</button>
          ))}
          <button type="button" className="ll-quiet-button" onClick={() => setIndex((previous) => (previous + 1) % quotes.length)}>Next quote</button>
          <button type="button" className="ll-quiet-button" onClick={() => setPaused((value) => !value)}>{paused ? "Resume" : "Pause"}</button>
        </div>
      </LibraryCard>
    </section>
  )
}
