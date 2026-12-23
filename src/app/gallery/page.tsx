"use client"

import { ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { ManuscriptCard, ManuscriptCardContent } from "@/components/ui/manuscript-card"
import { useState, useCallback, useRef } from "react"

// Existing repository album metadata, unchanged from the previous redesign commit.
const albums = [
  { name: "July 2026 — Panchakki Meetup", count: 8, location: "Panchakki, Aurangabad", description: "Reading by the historic water mill." },
  { name: "July 2026 — City Library Meetup", count: 12, location: "City Central Library", description: "A quiet afternoon among bookshelves." },
  { name: "June 2026 — Salim Ali Lake", count: 6, location: "Salim Ali Lake Garden", description: "Nature and literature in harmony." },
  { name: "June 2026 — Prozone Mall", count: 10, location: "Prozone Mall Food Court", description: "Casual reads over coffee." },
  { name: "May 2026 — Siddharth Garden", count: 15, location: "Siddharth Garden & Zoo", description: "Our largest gathering yet." },
]

export default function GalleryPage() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [currentIdx, setCurrentIdx] = useState(0)

  const openLightbox = useCallback((i: number) => {
    setCurrentIdx(i)
    dialog.current?.showModal()
  }, [])

  const closeLightbox = useCallback(() => dialog.current?.close(), [])

  const goNext = useCallback(() => {
    setCurrentIdx((p) => (p + 1) % albums.length)
  }, [])

  const goPrev = useCallback(() => {
    setCurrentIdx((p) => (p - 1 + albums.length) % albums.length)
  }, [])


  return (
    <div className="ll-interior">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeader primary
          title="Gallery"
          subtitle="Moments captured at our Sunday meetups across Aurangabad"
        />

        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album, i) => (
            <ManuscriptCard
              key={album.name}
              className="h-full group cursor-pointer"
              onClick={() => openLightbox(i)}
              label={album.name}
            >
              <ManuscriptCardContent className="pt-8 pb-6">
                <div className="mb-4 flex h-48 items-center justify-center rounded-sm border border-[--border-hairline] bg-[--bg-base] card-shadow-warm transition-all duration-500 group-hover:card-shadow-lift group-hover:border-[--accent-brass] img-zoom">
                  <div className="text-center px-4 transition-transform duration-600 group-hover:scale-105">
                    <ImageIcon className="mx-auto h-9 w-9 text-[--accent-brass]" />
                    <p className="mt-2 text-xs text-[--text-secondary]">{album.count} photos</p>
                  </div>
                </div>
                <h2 className="font-heading text-xl tracking-wide text-[--text-primary] group-hover:text-[--accent-brass] transition-colors duration-400">{album.name}</h2>
                <p className="mt-1 text-xs text-[--text-secondary]">{album.location}</p>
                <p className="mt-1.5 text-xs text-[--text-secondary] italic">{album.description}</p>
              </ManuscriptCardContent>
            </ManuscriptCard>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        className="ll-album-dialog"
        aria-labelledby="album-title"
        onClick={(event) => { if (event.target === event.currentTarget) closeLightbox() }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); goNext() }
          if (event.key === "ArrowLeft") { event.preventDefault(); goPrev() }
        }}
      >
          <div className="ll-album-dialog-inner">
            <div className="rounded-sm border border-[--border-hairline] bg-[--surface-card] p-6 max-w-lg">
              <div className="flex h-56 items-center justify-center bg-[--bg-base] rounded-sm mb-4">
                <ImageIcon className="h-12 w-12 text-[--accent-brass]" />
              </div>
              <h2 id="album-title" aria-live="polite" className="font-heading text-2xl text-[--text-primary]">{albums[currentIdx].name}</h2>
              <p className="text-sm text-[--text-secondary] mt-1">{albums[currentIdx].location}</p>
              <p className="text-sm text-[--text-secondary] mt-2">{albums[currentIdx].description}</p>
              <p className="text-xs text-[--accent-brass] mt-3">{albums[currentIdx].count} photos</p>
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={goPrev}
                  className="flex items-center gap-1 text-sm text-[--text-secondary] hover:text-[--accent-brass] transition-colors"
                  aria-label="Previous album"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  onClick={goNext}
                  className="flex items-center gap-1 text-sm text-[--text-secondary] hover:text-[--accent-brass] transition-colors"
                  aria-label="Next album"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <button
              onClick={closeLightbox}
              className="ll-album-close"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
      </dialog>
    </div>
  )
}
