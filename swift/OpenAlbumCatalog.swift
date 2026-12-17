import Foundation

/// 39 CC0 Public Domain fictional album covers & metadata for music apps,
/// SwiftUI previews, Demo Mode, and App Store Review Guideline 5.2.1 compliance.
/// Source: https://github.com/caowei922/open-album-covers
public enum OpenAlbumCatalog {
    public struct Album: Identifiable, Hashable, Sendable {
        public let id: String          // matches Asset Catalog name ("cover_01"..."cover_39")
        public let title: String
        public let artist: String
        public let genre: String
        public let year: Int
        public let dominantHex: String
        public let tracks: [String]
    }

    public static let albums: [Album] = [
        Album(id: "cover_01", title: "Solar Drift 09", artist: "Cyan Echo", genre: "Indie", year: 2024, dominantHex: "#58788C", tracks: ["Opening Signal", "Blue Exposure", "Solar Drift", "Film Grain", "Halogen", "Fading Line"]),
        Album(id: "cover_02", title: "Midnight Brass", artist: "Theo Brandt Quartet", genre: "Jazz", year: 1962, dominantHex: "#62656F", tracks: ["Velvet Brass", "Late Set", "Smoky Corner", "Blue Note Walk", "Half-Time", "Closing Chord"]),
        Album(id: "cover_03", title: "Prism Cycle", artist: "Chroma Club", genre: "Pop", year: 2025, dominantHex: "#96845E", tracks: ["Chroma I", "Spectrum Shift", "Radial Pulse", "Mirror Wheel", "Afterimage", "White Light"]),
        Album(id: "cover_04", title: "Silent Harbor", artist: "Soren Lind", genre: "Ambient", year: 2023, dominantHex: "#BEC3C4", tracks: ["Fjord Mist", "Timber Pier", "Cold Current", "Quiet Crossing", "North Sound", "Still Water"]),
        Album(id: "cover_05", title: "Velvet Static", artist: "Soft Static", genre: "Shoegaze", year: 1991, dominantHex: "#8D2E5D", tracks: ["Feedback Bloom", "Static Kiss", "Magenta Haze", "Glaze", "Slow Reverb", "Fade Out"]),
        Album(id: "cover_06", title: "Ruby Split", artist: "The Tangerines", genre: "Pop", year: 2024, dominantHex: "#6B9DAF", tracks: ["Ruby Seeds", "Cyan Summer", "Split Second", "Halftone Pop", "Sweet Acid", "Encore"]),
        Album(id: "cover_07", title: "Exit 42", artist: "Transit Dept.", genre: "Electronic", year: 2006, dominantHex: "#6AAD7A", tracks: ["Milepost 42", "Green Asphalt", "Yellow Divide", "Night Toll", "Overpass", "Last Exit"]),
        Album(id: "cover_08", title: "pulse", artist: "Club Signal", genre: "Pop", year: 2025, dominantHex: "#E4440B", tracks: ["Raw Signal", "Four on Floor", "Orange Room", "Sub Pressure", "Club Loop", "Afterhours"]),
        Album(id: "cover_09", title: "Cloud Room", artist: "Cielo", genre: "Dream-Pop", year: 2024, dominantHex: "#B5C3C9", tracks: ["Cumulus", "Wireframe", "High Altitude", "Coral Drift", "Open Window", "Skyline"]),
        Album(id: "cover_10", title: "Still Life No. 4", artist: "Veld", genre: "Art", year: 1983, dominantHex: "#40392B", tracks: ["Peony Study", "Silver Goblet", "Color Code", "Dark Oak", "Still Hour", "Gallery Close"]),
        Album(id: "cover_11", title: "Amber Drift", artist: "Sun Haze", genre: "Shoegaze", year: 1993, dominantHex: "#B4602E", tracks: ["Sun Curtain", "Ochre Wind", "Amber Haze", "Warm Blur", "Golden Tape", "Dusk Echo"]),
        Album(id: "cover_12", title: "Pocket Bloom", artist: "Meadowline", genre: "Indie", year: 2024, dominantHex: "#54A697", tracks: ["Cassette Walk", "Side A", "Pocket Tune", "Corner Store", "Turquoise", "Rewind"]),
        Album(id: "cover_13", title: "Static Arrows", artist: "Paper Cuts", genre: "Indie", year: 1988, dominantHex: "#F5CBCC", tracks: ["Paper Cut", "Ink Misprint", "Jagged Arrow", "Zine Issue 4", "Copy Shop", "B-Side"]),
        Album(id: "cover_14", title: "Caldera", artist: "Nullset", genre: "Post-Punk", year: 2022, dominantHex: "#171717", tracks: ["Contour 01", "Ash Ridge", "Volcanic Rim", "Silent Crater", "Black Linen", "Elevation"]),
        Album(id: "cover_15", title: "Salt Flat Piano", artist: "The Glass Horsemen", genre: "Rock", year: 1975, dominantHex: "#6B6873", tracks: ["Salt Mirror", "Ivory Keys", "Twilight Horizon", "Grand Echo", "Shallow Water", "Reflection"]),
        Album(id: "cover_16", title: "Moss Frequency", artist: "Halsa", genre: "Electronic", year: 2025, dominantHex: "#878653", tracks: ["Moss Tone", "Olive Wash", "Damp Tape", "Ghost Petal", "Low Frequency", "Spore"]),
        Album(id: "cover_17", title: "Last Bouquet", artist: "Night Bloom", genre: "Indie", year: 2023, dominantHex: "#312A21", tracks: ["Direct Flash", "Kraft Paper", "Wilted Rose", "Midnight Stem", "Shutter Click", "Last Petal"]),
        Album(id: "cover_18", title: "Cold Signal", artist: "Veld", genre: "Electronic", year: 2024, dominantHex: "#E0D8D4", tracks: ["Dot Matrix", "Primary Grid", "Color Study", "Bauhaus 88", "Tone Row", "Clean Slate"]),
        Album(id: "cover_19", title: "Northern Signal", artist: "Pine Archive", genre: "Electronic", year: 1998, dominantHex: "#93A38E", tracks: ["Pine Clearing", "Faded 78", "Tape Hiss", "Northern Trail", "Polaroid Sun", "Campfire"]),
        Album(id: "cover_20", title: "Shadow Wall", artist: "Elise Moreau", genre: "Rock", year: 1976, dominantHex: "#999999", tracks: ["Diagonal Sun", "Plaster Wall", "Wool Coat", "Silver Print", "Studio 3", "Monologue"]),
        Album(id: "cover_21", title: "Orbit Two", artist: "Cosmonaut Club", genre: "Electronic", year: 1979, dominantHex: "#B7AEA5", tracks: ["Orbit Two", "Amber Visor", "Launch Pad", "Dust Horizon", "Radio Static", "Touchdown"]),
        Album(id: "cover_22", title: "Marble Days", artist: "Elise Moreau", genre: "Pop", year: 2024, dominantHex: "#882926", tracks: ["Crimson Frame", "Leather Jacket", "Marble Floor", "Spotlight", "Second Take", "Curtain"]),
        Album(id: "cover_23", title: "Orbital Study", artist: "Floating Lines", genre: "Electronic", year: 2015, dominantHex: "#F1EAD9", tracks: ["Orbital I", "Fountain Ink", "Ellipse", "Rag Paper", "Fine Line", "Apogee"]),
        Album(id: "cover_24", title: "Dusk Flame", artist: "Ashlin Vey", genre: "Folk", year: 2023, dominantHex: "#4D555E", tracks: ["Evening Field", "Amber Flame", "Misty Air", "Standing Still", "Dusk Watch", "Ember"]),
        Album(id: "cover_25", title: "Two Moons", artist: "Aurelia", genre: "Ambient", year: 2021, dominantHex: "#9FA6AC", tracks: ["Two Moons", "Slate Tide", "Periwinkle", "Crash & Foam", "Cool Gel", "Low Swell"]),
        Album(id: "cover_26", title: "Tidewater", artist: "Halsa", genre: "Pop", year: 2024, dominantHex: "#9BC40B", tracks: ["Acid Emblem", "Tidewater", "Club 04", "Lime Strobe", "Bassline", "Breakbeat"]),
        Album(id: "cover_27", title: "Silent Coast", artist: "Harbor Bell", genre: "Folk", year: 2019, dominantHex: "#3F3F3F", tracks: ["Storm Headland", "Timber Light", "Salt Spray", "Foghorn", "Darkroom", "Silent Coast"]),
        Album(id: "cover_28", title: "Soft Afternoon", artist: "Meadowline", genre: "Indie", year: 1994, dominantHex: "#CBB4A1", tracks: ["Window Light", "Wooden Floor", "Back to Back", "Sepia Noon", "Soft Focus", "Late Tea"]),
        Album(id: "cover_29", title: "Orange Hour", artist: "Sofia Marin", genre: "Rock", year: 1973, dominantHex: "#302A27", tracks: ["Refraction", "Glass Prism", "Spectrum Beam", "Black Velvet", "Split Light", "Orange Hour"]),
        Album(id: "cover_30", title: "Hillside Row", artist: "Orla May", genre: "Folk", year: 2022, dominantHex: "#D1CEC3", tracks: ["Hillside Row", "Narrow Street", "Phone Wires", "Sketchbook", "Compact Car", "Ink Wash"]),
        Album(id: "cover_31", title: "Mare", artist: "Mortal Coast", genre: "Dream-Pop", year: 1986, dominantHex: "#695046", tracks: ["Magnolia", "Sea Foam", "Plum Shadow", "Double Frame", "Sepia Drift", "Mare"]),
        Album(id: "cover_32", title: "Fizz", artist: "The Tangerines", genre: "Pop", year: 2024, dominantHex: "#AE9528", tracks: ["Yellow Studio", "Side Profile", "Fizz Pop", "Bright Take", "Stereo Mix", "Outro"]),
        Album(id: "cover_33", title: "Morning Frosted", artist: "SLV-01", genre: "Ambient", year: 2025, dominantHex: "#D4D5DA", tracks: ["Morning Frost", "Ice Prism", "Pale Mint", "Frosted Glass", "SLV-01", "Quiet Dawn"]),
        Album(id: "cover_34", title: "Monochrome", artist: "Aurelia Duo", genre: "Jazz", year: 1967, dominantHex: "#383836", tracks: ["Saxophone Duo", "Dark Room", "Monochrome", "Velvet Swing", "Midnight Take", "Coda"]),
        Album(id: "cover_35", title: "Linen Days", artist: "Orla May", genre: "Jazz", year: 2021, dominantHex: "#262626", tracks: ["Grand Keys", "Ivory & Ebony", "Nocturne 09", "Pedal Tone", "Late Practice", "Resonance"]),
        Album(id: "cover_36", title: "Slow Static", artist: "Nullset", genre: "Post-Punk", year: 2023, dominantHex: "#727372", tracks: ["Slow Static", "White Noise", "Swiss Grid", "Nullset", "Monolith", "Signal Lost"]),
        Album(id: "cover_37", title: "Marigold", artist: "June Vega", genre: "Jazz", year: 2020, dominantHex: "#2E2E2E", tracks: ["Warm Portrait", "Grain 400", "Deep Soul", "Quiet Eyes", "Vinyl Spin", "Marigold"]),
        Album(id: "cover_38", title: "Double Exposure", artist: "Aero Glass", genre: "Folk", year: 2018, dominantHex: "#7A7A7A", tracks: ["Concrete Span", "Bridge Walk", "Guitar Case", "Gray Sky", "Double Frame", "Footsteps"]),
        Album(id: "cover_39", title: "Cherry Cola", artist: "Mimi Pop", genre: "Pop", year: 2024, dominantHex: "#531914", tracks: ["Neon Glow", "Cherry Cola", "Red Room", "Midnight Pop", "Velvet Hook", "Fade"]),
    ]
}
