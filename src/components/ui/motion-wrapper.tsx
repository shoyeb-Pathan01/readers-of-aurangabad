"use client"

import { useRef } from "react"
import { useInView, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

export function FadeIn({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: "some" })
  const reduced = useReducedMotion()
  return <div ref={ref} style={{ animationDelay: `${Math.min(delay, .2)}s` }} className={cn(className, seen && !reduced && "ll-interior-entered")}>{children}</div>
}

export function StaggerContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: "some" })
  const reduced = useReducedMotion()
  return <div ref={ref} className={cn(className, seen && !reduced && "ll-interior-stagger")}>{children}</div>
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}
