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

The original community logo is used unchanged in the shell and on the homepage cover, per the owner’s explicit direction. The monument arch is part of the supplied logo only. The surrounding layout uses double-line manuscript frames, not architectural arches. No database integration was added or removed. Avoid treating hard-coded content or client-side prototype state as verified live records.


## Phase two: remaining pages

- Community: manuscript header, mission and organizer cards, and keyboard-operable FAQ.
- Books: responsive catalog with existing recommendations, metadata and attributions visible without hover.
- Meetups: the shared folio and card system restyle the existing schedule. The original hard-coded dates and registration behavior are unchanged.
- Gallery: album metadata remains, with no fabricated photos. The native dialog supports keyboard arrows, Escape and focus return.
- Contact: the original address and fields open a user-reviewed draft in the local email app; no backend sends or collects the form.
- Login, error and not-found screens use the same folio treatment. Admin navigation is available on mobile, with unchanged authorization and data handling.
