# Open Album Covers

**39 curated, copyright-free (CC0) fictional album covers crafted for music apps, App Store screenshots, Demo Modes, and UI prototypes.**

English | [简体中文](./README.zh-CN.md) | [Live Interactive Gallery](https://caowei922.github.io/open-album-covers/) | [App Store 5.2.1 Guide](./APP_REVIEW_5_2_1.md)

[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](./LICENSE)
[![Covers](https://img.shields.io/badge/Covers-39_Curated_Records-E5A93C.svg)](#whats-included)
[![Built by Sleeve](https://img.shields.io/badge/Crafted_by-Sleeve_Album_Player-111114.svg)](https://apps.apple.com/app/id6774548921)

<p align="center">
  <img src="./previews/hero_wall.jpg" alt="Open Album Covers — 39 CC0 Fictional Album Artworks" width="100%" />
</p>

---

## Why This Exists

If you build a music player, Apple Music / Spotify client, Home Screen widget, Plexamp/Navidrome skin, or vinyl shelf UI, you will eventually hit **Apple App Store Review Guideline 5.2.1**:

> *"The app includes protected album cover artworks in app icons, screenshots or previews without the necessary authorization."*

Most developers end up either risking rejection with real commercial covers, or settling for generic gradient squares and glossy AI stock illustrations that make a carefully engineered music app look cheap.

**Open Album Covers** was created while building [**Sleeve**](https://apps.apple.com/app/id6774548921) (an album wall & 3D cover player for Apple Music). Instead of generic placeholders, every cover here is art-directed around authentic record-label visual grammar — **Blue Note modernism, ECM framed Nordic photography, 4AD darkroom textures, Factory/Saville minimalism, Warp Swiss graphics, Hipgnosis surreal photography, 1990s Shoegaze 35mm blur, Punk-Zine Risograph, and Pop-Art screenprints** — with **100% original fictional subjects, fictional artists, and fictional album titles**.

- **100% CC0 Public Domain** — free for commercial apps, App Store / Play Store screenshots, websites, and UI kits. No attribution required.
- **Zero real artists, bands, trademarks, or copyrighted photos.**
- **Balanced color & light/dark rhythm** — designed specifically to look like a real music lover's library when tiled on a grid or fanned in 3D Cover Flow.

---

## What's Included

| Path | Description | Size |
| :--- | :--- | :--- |
| `covers/1024/` | 39 square `1024×1024` JPG covers (iOS, macOS, iPadOS, Web, Store Screenshots) | ~5.2 MB |
| `covers/300/` | 39 lightweight `300×300` JPG thumbnails (watchOS, Widgets, fast web grids) | ~470 KB |
| `catalog.json` | Complete metadata: fictional `title`, `artist`, `genre`, `year`, `lineage`, `tone`, `dominantColor`, and 6 fictional `tracks` per album | ~18 KB |
| `swift/OpenAlbumCatalog.swift` | Drop-in `Sendable` Swift catalog struct for SwiftUI & Demo Mode | Ready to paste |
| `typescript/catalog.ts` | Typed TypeScript module for React / Next.js / Electron players | Ready to paste |
| `scripts/export_xcassets.py` | One-command exporter into Xcode `Assets.xcassets` `.imageset` bundles | Python 3 + Pillow |
| `APP_REVIEW_5_2_1.md` | Copy-paste App Store Review Note & Original Artwork Provenance Declaration template | Proven on ASC |

---

## Quick Start

### 1. Xcode / SwiftUI (iOS, macOS, watchOS, tvOS, visionOS)

Export directly into your Xcode `Assets.xcassets`:

```bash
# iOS / macOS / tvOS (1024x1024)
python3 scripts/export_xcassets.py --out /path/to/YourApp/Assets.xcassets --size 1024 --quality 82

# watchOS (300x300, under 500 KB total)
python3 scripts/export_xcassets.py --out /path/to/YourWatchApp/Assets.xcassets --size 300 --quality 78
```

Then drop [`swift/OpenAlbumCatalog.swift`](./swift/OpenAlbumCatalog.swift) into your target:

```swift
ForEach(OpenAlbumCatalog.albums) { album in
    Image(album.id) // "cover_01" ... "cover_39"
        .resizable()
        .scaledToFill()
}
```

### 2. Web / React / TypeScript

Copy `covers/` into your `public/` folder and import [`typescript/catalog.ts`](./typescript/catalog.ts) or [`catalog.json`](./catalog.json):

```ts
import { OPEN_ALBUMS } from "./catalog";

OPEN_ALBUMS.map((album) => (
  <img key={album.id} src={`/${album.files["300"]}`} alt={`${album.title} — ${album.artist}`} />
));
```

### 3. Passing App Store Review Guideline 5.2.1

Because these covers intentionally look like authentic physical records, attaching a brief provenance note in **App Store Connect → App Review Information** saves a review round-trip. We included our exact battle-tested note & declaration template in **[`APP_REVIEW_5_2_1.md`](./APP_REVIEW_5_2_1.md)**.

---

## Visual Index (`#01`–`#39`)

<p align="center">
  <img src="./previews/contact_sheet.jpg" alt="Numbered Contact Sheet #01–#39" width="100%" />
</p>

Browse & preview all 39 covers live on a staggered record wall in the **[Interactive Gallery →](https://caowei922.github.io/open-album-covers/)**

---

## License

Dedicated to the public domain under **[CC0 1.0 Universal](./LICENSE)**.
You can copy, modify, distribute, and use all covers and metadata commercially — including in App Store screenshots and paid apps — without asking permission or giving attribution.

---

<p align="center">
  Crafted with love by <a href="https://sleeve.vercel.app"><b>Sleeve</b></a> — turn your Apple Music library into a living album wall, 3D cover browser, editorial booklets, and Home Screen record shelves.<br/>
  <a href="https://apps.apple.com/app/id6774548921">Download Sleeve on the App Store</a> · <a href="https://sleeve.vercel.app">Website</a>
</p>
