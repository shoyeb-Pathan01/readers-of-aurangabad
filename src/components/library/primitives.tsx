import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { LogoMark } from "@/lib/mughal-patterns"

export function ManuscriptFrame({ className }: { className?: string }) {
  return (
    <span className={cn("ll-frame", className)} aria-hidden="true">
      {[0, 1, 2, 3].map((corner) => (
        <svg key={corner} viewBox="0 0 28 28" fill="none" className="ll-corner">
          <path d="M2 25V2h23M7 24V7h17M8 18c0-5 5-10 10-10M10 13l3-3 3 3-3 3Z" stroke="currentColor" strokeWidth=".9" />
          <circle cx="21" cy="7" r="1.25" fill="currentColor" />
        </svg>
      ))}
    </span>
  )
}

export function LibraryMark({ className }: { className?: string }) {
  return <LogoMark className={cn("ll-mark", className)} sizes="(min-width: 896px) 46px, 40px" decorative />
}

export function LibraryHeading({ id, title, subtitle }: { id: string; title: string; subtitle?: string }) {
  return (
    <div className="ll-heading" data-ll-reveal>
      <span className="ll-rule" aria-hidden="true" />
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

export function LibraryCard({ children, className, featured = false }: { children: React.ReactNode; className?: string; featured?: boolean }) {
  return (
    <div className={cn("ll-card", className)} data-ll-reveal>
      <ManuscriptFrame />
      {featured && <span className="ll-ribbon" aria-hidden="true" />}
      <div className="ll-card-content">{children}</div>
    </div>
  )
}

export function LibraryLink({ href, children, solid = false }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <Link href={href} className={cn("ll-link", solid && "ll-link-solid")}>
      <span>{children}</span><ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
    </Link>
  )
}
