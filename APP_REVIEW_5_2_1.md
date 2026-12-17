# Passing App Store Review Guideline 5.2.1 (Album Cover Artwork)

When submitting music players, widgets, or streaming clients to the Apple App Store, reviewers frequently flag commercial album covers in screenshots, previews, or built-in Demo modes under **Guideline 5.2.1 — Intellectual Property**:

> *"The app includes protected album cover artworks in app icons, screenshots or previews without the necessary authorization."*

## Checklist Before Submitting

1. **Replace every screenshot across ALL localized storefronts** (don't forget secondary locales, iPad screenshots, or App Preview videos if they show real albums).
2. **Double-check floating mini-players and lock-screen pills** — make sure no real song title, real artist name, or cached real artwork thumbnail appears in your status/now-playing bar!
3. **Tell App Review proactively** — because realistic art-directed covers (like *Midnight Brass* or *Northern Signal*) look like real records, leave a clear note in **App Review Information → Notes** so the reviewer knows immediately that all covers are CC0 fictional works.

---

## Copy-Paste App Review Notes Template

Paste this into **App Store Connect → Version → App Review Information → Notes**:

```text
Guideline 5.2.1 Compliance (Original / CC0 Fictional Artwork):
All third-party album cover artworks have been removed from our App Store screenshots, previews, and built-in Demo mode. Every album cover, album title, and artist name displayed in our screenshots comes from the CC0 Public Domain "Open Album Covers" collection (https://github.com/caowei922/open-album-covers). None of the depicted albums, artists, or record labels exist in reality, and no copyrighted third-party music artwork or trademarks are used.

When installed by end users, the app displays artwork strictly from the user's own authorized music library (e.g., via Apple MusicKit).
```

---

## Optional: Attach a Provenance PDF

If your submission was previously rejected under Guideline 5.2.1 and Apple asked for *"documentary evidence in the App Review Information section"*:

1. Print [`previews/contact_sheet.jpg`](./previews/contact_sheet.jpg) alongside a 1-page declaration listing the fictional album titles from [`catalog.json`](./catalog.json) and citing the CC0 1.0 Public Domain dedication (`https://github.com/caowei922/open-album-covers/blob/main/LICENSE`).
2. Attach the PDF under **App Store Connect → App Review Information → Attachment**.
3. Reply in Resolution Center noting that all third-party artwork has been replaced with CC0 fictional covers documented in the attachment.
