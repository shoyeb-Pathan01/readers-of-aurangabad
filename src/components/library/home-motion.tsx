"use client"

import { useEffect } from "react"

export function HomeMotion() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>(".ll-home")
    if (!home || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let played = false
    try {
      played = sessionStorage.getItem("living-library-cover") === "played"
      if (!played) sessionStorage.setItem("living-library-cover", "played")
    } catch {
      // The cover is decorative; storage is optional.
    }
    if (!played) home.querySelector(".ll-volume")?.classList.add("ll-cover-opening")

    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("ll-entered")
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.16 })
    home.querySelectorAll("[data-ll-reveal]").forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return null
}
