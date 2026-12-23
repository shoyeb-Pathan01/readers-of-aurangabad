import { BookOpen } from "lucide-react"

export function ManuscriptDivider({ className }: { className?: string }) {
  return <span className={`ll-rule inline-block w-12 border-t-[3px] border-double border-[var(--ll-gold)] ${className ?? ""}`} aria-hidden="true" />
}

export function LogoMark({
  className,
  decorative = false,
}: {
  className?: string
  sizes?: string
  decorative?: boolean
}) {
  return (
    <span role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : "Readers of Aurangabad"}
      className={`inline-grid shrink-0 place-items-center border border-[var(--ll-gold)] bg-[var(--ll-emerald)] text-[#fffbf2] ${className ?? ""}`}>
      <BookOpen size={19} strokeWidth={1.5} aria-hidden="true" />
    </span>
  )
}

export function HeartDoodle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 21C12 21 3.5 15.5 3.5 9.5C3.5 6.5 5.8 4.5 8 4.5C9.5 4.5 11 5.5 12 7C13 5.5 14.5 4.5 16 4.5C18.2 4.5 20.5 6.5 20.5 9.5C20.5 15.5 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 19.5C12 19.5 5 15 5 10C5 7.8 6.5 6 8.5 6C10 6 11.5 7 12 8.5C12.5 7 14 6 15.5 6C17.5 6 19 7.8 19 10C19 15 12 19.5 12 19.5Z"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="none"
        opacity="0.3"
      />
    </svg>
  )
}

export function ExLibrisStamp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="0.3" opacity="0.3" />
      <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="0.4" opacity="0.4" strokeDasharray="2 2" />
      <path
        d="M22 22L32 16L42 22V42L32 48L22 42V22Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M26 26L32 23L38 26V38L32 41L26 38V26Z"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="none"
        opacity="0.3"
      />
      <circle cx="32" cy="32" r="3" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
    </svg>
  )
}
