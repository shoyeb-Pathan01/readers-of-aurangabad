import Link from "next/link"
import { SITE_NAME, NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants"
import { LibraryMark } from "@/components/library/primitives"
import { SocialIcons } from "@/components/ui/social-icons"

export function Footer() {
  return (
    <footer className="ll-footer">
      <div className="ll-shell">
        <div className="ll-footer-inner">
          <div>
            <Link href="/" className="ll-brand"><LibraryMark />{SITE_NAME}</Link>
            <p>Igniting the love for reading in Aurangabad — one Sunday, one book, one conversation at a time.</p>
            <SocialIcons className="mt-3" />
          </div>
          <div>
            <h2>Navigate</h2>
            <ul>{NAV_LINKS.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Connect</h2>
            <ul>
              <li><a href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a></li>
              <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={SOCIAL_LINKS.telegram} target="_blank" rel="noopener noreferrer">Telegram</a></li>
            </ul>
            <h2 className="mt-4">About</h2>
            <p>An open reading community in Aurangabad. No boundaries of religion, language, age, or gender — anyone who loves reading is welcome.</p>
          </div>
        </div>
        <div className="ll-footer-end">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.<br />
          Crafted for Book Lovers with 💓 by Shoyeb Khan
        </div>
      </div>
    </footer>
  )
}
