"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, User, X } from "lucide-react"
import { useSession } from "next-auth/react"
import { NAV_LINKS, SITE_NAME } from "@/lib/constants"
import { LibraryMark } from "@/components/library/primitives"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { LoginButton, LogoutButton } from "@/components/ui/auth-buttons"

export function Nav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const authRef = useRef<HTMLDivElement>(null)
  const authButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { data: session } = useSession()

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!authRef.current?.contains(event.target as Node)) setAuthOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (authOpen) { setAuthOpen(false); authButton.current?.focus() }
      if (mobileOpen) { setMobileOpen(false); menuButton.current?.focus() }
    }
    document.addEventListener("pointerdown", dismiss)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("pointerdown", dismiss)
      document.removeEventListener("keydown", escape)
    }
  }, [authOpen, mobileOpen])

  const account = (
    <>
      {session ? (
        <>
          <p>{session.user?.email}</p>
          <LogoutButton className="w-full justify-center" />
        </>
      ) : (
        <>
          <p>Sign in to suggest books, write reviews, and join the conversation.</p>
          <LoginButton className="w-full justify-center" />
        </>
      )}
    </>
  )

  function renderLinks(onNavigate?: () => void) {
    return NAV_LINKS.map((item) => (
      <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="ll-nav-link" onClick={onNavigate}>
        {item.label}
      </Link>
    ))
  }

  return (
    <header className="ll-nav">
      <div className="ll-nav-bar ll-shell">
        <Link href="/" className="ll-brand" onClick={() => setMobileOpen(false)}>
          <LibraryMark />{SITE_NAME}
        </Link>
        <nav className="ll-nav-desktop" aria-label="Main navigation">{renderLinks()}</nav>
        <div className="ll-nav-actions">
          <ThemeToggle className="ll-icon-button" />
          <div className="ll-account" ref={authRef}>
            <button type="button" className="ll-icon-button" ref={authButton} aria-expanded={authOpen} aria-controls="library-account"
              aria-label={session ? "Account menu" : "Sign in"} onClick={() => setAuthOpen((open) => !open)}>
              {session?.user?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={session.user.image} alt="" className="h-7 w-7 rounded-full" />
              ) : <User size={19} aria-hidden="true" />}
            </button>
            <div id="library-account" className="ll-account-panel" hidden={!authOpen}>{account}</div>
          </div>
          <button type="button" className="ll-icon-button ll-mobile-toggle" ref={menuButton} aria-expanded={mobileOpen} aria-controls="library-mobile"
            aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="library-mobile" className="ll-mobile-panel" hidden={!mobileOpen}>
        <div className="ll-shell">
          <nav aria-label="Mobile navigation">{renderLinks(() => setMobileOpen(false))}</nav>
          <div className="ll-account-panel">{account}</div>
        </div>
      </div>
    </header>
  )
}
