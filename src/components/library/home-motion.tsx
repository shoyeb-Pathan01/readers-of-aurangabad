"use client"

import { useEffect } from "react"

export function HomeMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>(".ll-home")
    if (!home) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const quill = home.querySelector<HTMLInputElement>("#ll-quill-toggle")
    const book = quill?.closest<HTMLElement>(".ll-frontispiece")
    const pen = book?.querySelector<HTMLElement>(".ll-quill-travel")
    let closeTimer: number | undefined
    let resetTimer: number | undefined
    const resetWritten = () => book?.removeAttribute("data-quill-written")
    const autoClose = () => {
      if (!quill?.checked || !book) return
      window.clearTimeout(closeTimer)
      book.setAttribute("data-quill-written", "")
      quill.checked = false
      resetTimer = window.setTimeout(resetWritten, reducedMotion.matches ? 0 : 1800)
    }
    const onQuillToggle = () => {
      window.clearTimeout(closeTimer)
      window.clearTimeout(resetTimer)
      resetWritten()
      if (quill?.checked) closeTimer = window.setTimeout(autoClose, reducedMotion.matches ? 4600 : 3900)
    }
    const detachQuill = () => {
      quill?.removeEventListener("change", onQuillToggle)
      window.clearTimeout(closeTimer)
      window.clearTimeout(resetTimer)
    }
    if (pen) quill?.addEventListener("change", onQuillToggle)
    if (reducedMotion.matches) return detachQuill

    let played = false
    try {
      played = sessionStorage.getItem("living-library-cover") === "played"
      if (!played) sessionStorage.setItem("living-library-cover", "played")
    } catch {
      // The cover is decorative; storage is optional.
    }
    if (!played) home.querySelector(".ll-volume")?.classList.add("ll-cover-opening")

    if (!("IntersectionObserver" in window)) return detachQuill
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("ll-entered")
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.16 })
    home.querySelectorAll("[data-ll-reveal]").forEach((node) => observer.observe(node))
    return () => {
      observer.disconnect()
      detachQuill()
    }
  }, [])
  return null
}
