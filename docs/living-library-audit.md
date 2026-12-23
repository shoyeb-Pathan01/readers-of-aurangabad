# Living Library — phase-one audit

Base: production branch master at 6fac866. Work stays on redesign. Phase one changes the homepage and shared visual foundation, not the remaining route layouts or their data flows.

| Surface | Existing feature/data | Phase-one handling |
| --- | --- | --- |
| / | Meetup entry and journal jump, reading journey, community totals and testimonials, quote carousel, featured book and links | Rebuilt with the same source content; added explicit quote pause and keyboard-visible controls. |
| /community | Community introduction, values, organizers, FAQ | Layout and FAQ behavior unchanged; inherited shared type, palette and rectangular decoration. |
| /books | Existing recommendations and ratings | Layout and data unchanged; shared font and palette only. |
| /meetups | Existing schedule, attendance details and related links | Layout and data unchanged; no new meetup or claim. |
| /gallery | In-code album records, placeholder artwork and keyboard lightbox | Existing gallery state and placeholder data unchanged; no photos fabricated. |
| /contact | Contact links and local form feedback state | No new API or messaging service. The pre-existing form does not transmit messages. |
| /login and /api/auth | Google sign-in, Auth.js routes and session callbacks | No changes to auth handlers or provider. The shared navigation retains account actions and exposes them on mobile. |
| /admin and six subroutes | Protected dashboard, books, gallery, meetups, members, reviews and settings | No authorization, page data or mutation changes. Existing local/static UI remains local/static. |
| /robots.txt, /sitemap.xml and error views | Search metadata and error handling | Routes and error logic unchanged. Shared marks and tokens carry through. |

The older architectural artwork is retained as a source asset, not used in the redesigned shell or homepage. Its arch is replaced visually by a book mark and double-line manuscript frames. No database integration was added or removed. Avoid treating hard-coded content or client-side prototype state as verified live records.

The remaining layouts await approval. Review the homepage in light and dark modes, mobile navigation and the treatment of the book cover before reworking other pages.
