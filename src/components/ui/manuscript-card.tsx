import { ManuscriptFrame } from "@/components/library/primitives"
import { cn } from "@/lib/utils"

export function ManuscriptCard({ children, className, onClick, label, featured = false }: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  label?: string
  featured?: boolean
}) {
  const content = <>
    <ManuscriptFrame />
    {featured && <span className="ll-ribbon" aria-hidden="true" />}
    {children}
  </>
  const classes = cn("ll-card ll-interior-card", className)
  return onClick
    ? <div className={classes}>{content}<button type="button" className="ll-card-open" aria-label={label} onClick={onClick} /></div>
    : <div className={classes}>{content}</div>
}

export function ManuscriptCardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("ll-card-content", className)}>{children}</div>
}
