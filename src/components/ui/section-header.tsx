import { cn } from "@/lib/utils"
import { ManuscriptFrame } from "@/components/library/primitives"

export function SectionHeader({ title, subtitle, className, primary = false }: {
  title: string
  subtitle?: string
  className?: string
  primary?: boolean
}) {
  const legacy = title === "Our Community" || title === "Meetups"
  primary = primary || legacy
  const Heading = primary ? "h1" : "h2"
  return (
    <header data-ll-legacy={legacy || undefined} className={cn(primary ? "ll-folio" : "ll-heading ll-interior-heading", className)}>
      {primary && <ManuscriptFrame />}
      <div className="ll-folio-copy">
        <span className="ll-rule" aria-hidden="true" />
        <Heading>{title}</Heading>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  )
}
