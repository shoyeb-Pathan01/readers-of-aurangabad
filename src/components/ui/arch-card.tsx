"use client"

import Link from "next/link"
import { useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

interface ArchCardProps {
  children: React.ReactNode
  className?: string
  href?: string
  tilt?: boolean
  torn?: boolean
  onClick?: () => void
}

export function ArchCard({ children, className, href, tilt = true, torn = false, onClick }: ArchCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tiltStyle, setTiltStyle] = useState({})
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -3
    const rotateY = ((x - centerX) / centerX) * 3
    setTiltStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: "transform 0.12s ease-out",
    })
  }, [tilt])

  const handleMouseEnter = useCallback(() => {
    setHovered(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovered(false)
    setTiltStyle({
      transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.6s ease",
    })
  }, [])

  const shared = cn(
    "relative overflow-hidden rounded-sm",
    "bg-[--surface-card] border border-[--border-hairline]",
    "card-shadow-warm",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--accent-brass] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg-base]",
    "transition-all duration-500 ease-out",
    hovered
      ? "card-shadow-lift -translate-y-1.5 border-[--accent-brass]/40 brass-border-glow"
      : "",
    href && "cursor-pointer",
    torn && "torn-edge",
    className,
  )

  const content = (
    <div
      ref={cardRef}
      className="h-full"
      style={{ transformStyle: "preserve-3d", ...tiltStyle }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="pointer-events-none absolute inset-1.5 border border-[var(--ll-thread)] opacity-55" aria-hidden="true" />
      <div className="relative z-20 pt-8 md:pt-10 h-full">{children}</div>
    </div>
  )

  if (href) return <Link href={href} className={shared}>{content}</Link>
  if (onClick) return <div className={shared} onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick() }}>{content}</div>
  return <div className={shared}>{content}</div>
}

export function ArchCardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-5 pb-5 md:px-6 md:pb-6", className)}>{children}</div>
}
