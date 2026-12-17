export interface OpenAlbum {
  id: string;
  number: number;
  title: string;
  artist: string;
  genre: string;
  year: number;
  lineage: string;
  tone: "light" | "mid" | "dark";
  dominantColor: string;
  files: {
    "1024": string;
    "300": string;
  };
  tracks: string[];
}

export const OPEN_ALBUMS: OpenAlbum[] = [
  {
    "id": "cover_01",
    "number": 1,
    "title": "Solar Drift 09",
    "artist": "Cyan Echo",
    "genre": "Indie",
    "year": 2024,
    "lineage": "Cyanotype / Zine Strip",
    "tone": "mid",
    "dominantColor": "#58788C",
    "files": {
      "1024": "covers/1024/cover_01.jpg",
      "300": "covers/300/cover_01.jpg"
    },
    "tracks": [
      "Opening Signal",
      "Blue Exposure",
      "Solar Drift",
      "Film Grain",
      "Halogen",
      "Fading Line"
    ]
  },
  {
    "id": "cover_02",
    "number": 2,
    "title": "Midnight Brass",
    "artist": "Theo Brandt Quartet",
    "genre": "Jazz",
    "year": 1962,
    "lineage": "Blue Note / Reid Miles",
    "tone": "mid",
    "dominantColor": "#62656F",
    "files": {
      "1024": "covers/1024/cover_02.jpg",
      "300": "covers/300/cover_02.jpg"
    },
    "tracks": [
      "Velvet Brass",
      "Late Set",
      "Smoky Corner",
      "Blue Note Walk",
      "Half-Time",
      "Closing Chord"
    ]
  },
  {
    "id": "cover_03",
    "number": 3,
    "title": "Prism Cycle",
    "artist": "Chroma Club",
    "genre": "Pop",
    "year": 2025,
    "lineage": "Optical Pop / Jamie xx",
    "tone": "mid",
    "dominantColor": "#96845E",
    "files": {
      "1024": "covers/1024/cover_03.jpg",
      "300": "covers/300/cover_03.jpg"
    },
    "tracks": [
      "Chroma I",
      "Spectrum Shift",
      "Radial Pulse",
      "Mirror Wheel",
      "Afterimage",
      "White Light"
    ]
  },
  {
    "id": "cover_04",
    "number": 4,
    "title": "Silent Harbor",
    "artist": "Soren Lind",
    "genre": "Ambient",
    "year": 2023,
    "lineage": "ECM Records / Nordic",
    "tone": "light",
    "dominantColor": "#BEC3C4",
    "files": {
      "1024": "covers/1024/cover_04.jpg",
      "300": "covers/300/cover_04.jpg"
    },
    "tracks": [
      "Fjord Mist",
      "Timber Pier",
      "Cold Current",
      "Quiet Crossing",
      "North Sound",
      "Still Water"
    ]
  },
  {
    "id": "cover_05",
    "number": 5,
    "title": "Velvet Static",
    "artist": "Soft Static",
    "genre": "Shoegaze",
    "year": 1991,
    "lineage": "Shoegaze / Creation",
    "tone": "dark",
    "dominantColor": "#8D2E5D",
    "files": {
      "1024": "covers/1024/cover_05.jpg",
      "300": "covers/300/cover_05.jpg"
    },
    "tracks": [
      "Feedback Bloom",
      "Static Kiss",
      "Magenta Haze",
      "Glaze",
      "Slow Reverb",
      "Fade Out"
    ]
  },
  {
    "id": "cover_06",
    "number": 6,
    "title": "Ruby Split",
    "artist": "The Tangerines",
    "genre": "Pop",
    "year": 2024,
    "lineage": "Art Vinyl Pop-Art",
    "tone": "mid",
    "dominantColor": "#6B9DAF",
    "files": {
      "1024": "covers/1024/cover_06.jpg",
      "300": "covers/300/cover_06.jpg"
    },
    "tracks": [
      "Ruby Seeds",
      "Cyan Summer",
      "Split Second",
      "Halftone Pop",
      "Sweet Acid",
      "Encore"
    ]
  },
  {
    "id": "cover_07",
    "number": 7,
    "title": "Exit 42",
    "artist": "Transit Dept.",
    "genre": "Electronic",
    "year": 2006,
    "lineage": "Warp / Swiss Highway",
    "tone": "mid",
    "dominantColor": "#6AAD7A",
    "files": {
      "1024": "covers/1024/cover_07.jpg",
      "300": "covers/300/cover_07.jpg"
    },
    "tracks": [
      "Milepost 42",
      "Green Asphalt",
      "Yellow Divide",
      "Night Toll",
      "Overpass",
      "Last Exit"
    ]
  },
  {
    "id": "cover_08",
    "number": 8,
    "title": "pulse",
    "artist": "Club Signal",
    "genre": "Pop",
    "year": 2025,
    "lineage": "Pitchfork Brutalist Type",
    "tone": "mid",
    "dominantColor": "#E4440B",
    "files": {
      "1024": "covers/1024/cover_08.jpg",
      "300": "covers/300/cover_08.jpg"
    },
    "tracks": [
      "Raw Signal",
      "Four on Floor",
      "Orange Room",
      "Sub Pressure",
      "Club Loop",
      "Afterhours"
    ]
  },
  {
    "id": "cover_09",
    "number": 9,
    "title": "Cloud Room",
    "artist": "Cielo",
    "genre": "Dream-Pop",
    "year": 2024,
    "lineage": "Pastel Dream-Pop",
    "tone": "light",
    "dominantColor": "#B5C3C9",
    "files": {
      "1024": "covers/1024/cover_09.jpg",
      "300": "covers/300/cover_09.jpg"
    },
    "tracks": [
      "Cumulus",
      "Wireframe",
      "High Altitude",
      "Coral Drift",
      "Open Window",
      "Skyline"
    ]
  },
  {
    "id": "cover_10",
    "number": 10,
    "title": "Still Life No. 4",
    "artist": "Veld",
    "genre": "Art",
    "year": 1983,
    "lineage": "Factory / Peter Saville",
    "tone": "dark",
    "dominantColor": "#40392B",
    "files": {
      "1024": "covers/1024/cover_10.jpg",
      "300": "covers/300/cover_10.jpg"
    },
    "tracks": [
      "Peony Study",
      "Silver Goblet",
      "Color Code",
      "Dark Oak",
      "Still Hour",
      "Gallery Close"
    ]
  },
  {
    "id": "cover_11",
    "number": 11,
    "title": "Amber Drift",
    "artist": "Sun Haze",
    "genre": "Shoegaze",
    "year": 1993,
    "lineage": "Warm Shoegaze Blur",
    "tone": "mid",
    "dominantColor": "#B4602E",
    "files": {
      "1024": "covers/1024/cover_11.jpg",
      "300": "covers/300/cover_11.jpg"
    },
    "tracks": [
      "Sun Curtain",
      "Ochre Wind",
      "Amber Haze",
      "Warm Blur",
      "Golden Tape",
      "Dusk Echo"
    ]
  },
  {
    "id": "cover_12",
    "number": 12,
    "title": "Pocket Bloom",
    "artist": "Meadowline",
    "genre": "Indie",
    "year": 2024,
    "lineage": "Turquoise Illustrated",
    "tone": "mid",
    "dominantColor": "#54A697",
    "files": {
      "1024": "covers/1024/cover_12.jpg",
      "300": "covers/300/cover_12.jpg"
    },
    "tracks": [
      "Cassette Walk",
      "Side A",
      "Pocket Tune",
      "Corner Store",
      "Turquoise",
      "Rewind"
    ]
  },
  {
    "id": "cover_13",
    "number": 13,
    "title": "Static Arrows",
    "artist": "Paper Cuts",
    "genre": "Indie",
    "year": 1988,
    "lineage": "Punk Zine Risograph",
    "tone": "light",
    "dominantColor": "#F5CBCC",
    "files": {
      "1024": "covers/1024/cover_13.jpg",
      "300": "covers/300/cover_13.jpg"
    },
    "tracks": [
      "Paper Cut",
      "Ink Misprint",
      "Jagged Arrow",
      "Zine Issue 4",
      "Copy Shop",
      "B-Side"
    ]
  },
  {
    "id": "cover_14",
    "number": 14,
    "title": "Caldera",
    "artist": "Nullset",
    "genre": "Post-Punk",
    "year": 2022,
    "lineage": "Factory / Data-Viz Linen",
    "tone": "dark",
    "dominantColor": "#171717",
    "files": {
      "1024": "covers/1024/cover_14.jpg",
      "300": "covers/300/cover_14.jpg"
    },
    "tracks": [
      "Contour 01",
      "Ash Ridge",
      "Volcanic Rim",
      "Silent Crater",
      "Black Linen",
      "Elevation"
    ]
  },
  {
    "id": "cover_15",
    "number": 15,
    "title": "Salt Flat Piano",
    "artist": "The Glass Horsemen",
    "genre": "Rock",
    "year": 1975,
    "lineage": "Hipgnosis Surreal",
    "tone": "mid",
    "dominantColor": "#6B6873",
    "files": {
      "1024": "covers/1024/cover_15.jpg",
      "300": "covers/300/cover_15.jpg"
    },
    "tracks": [
      "Salt Mirror",
      "Ivory Keys",
      "Twilight Horizon",
      "Grand Echo",
      "Shallow Water",
      "Reflection"
    ]
  },
  {
    "id": "cover_16",
    "number": 16,
    "title": "Moss Frequency",
    "artist": "Halsa",
    "genre": "Electronic",
    "year": 2025,
    "lineage": "Acid-Olive Experimental",
    "tone": "mid",
    "dominantColor": "#878653",
    "files": {
      "1024": "covers/1024/cover_16.jpg",
      "300": "covers/300/cover_16.jpg"
    },
    "tracks": [
      "Moss Tone",
      "Olive Wash",
      "Damp Tape",
      "Ghost Petal",
      "Low Frequency",
      "Spore"
    ]
  },
  {
    "id": "cover_17",
    "number": 17,
    "title": "Last Bouquet",
    "artist": "Night Bloom",
    "genre": "Indie",
    "year": 2023,
    "lineage": "Indie Flash Photo",
    "tone": "dark",
    "dominantColor": "#312A21",
    "files": {
      "1024": "covers/1024/cover_17.jpg",
      "300": "covers/300/cover_17.jpg"
    },
    "tracks": [
      "Direct Flash",
      "Kraft Paper",
      "Wilted Rose",
      "Midnight Stem",
      "Shutter Click",
      "Last Petal"
    ]
  },
  {
    "id": "cover_18",
    "number": 18,
    "title": "Cold Signal",
    "artist": "Veld",
    "genre": "Electronic",
    "year": 2024,
    "lineage": "Bauhaus Rainbow Dots",
    "tone": "light",
    "dominantColor": "#E0D8D4",
    "files": {
      "1024": "covers/1024/cover_18.jpg",
      "300": "covers/300/cover_18.jpg"
    },
    "tracks": [
      "Dot Matrix",
      "Primary Grid",
      "Color Study",
      "Bauhaus 88",
      "Tone Row",
      "Clean Slate"
    ]
  },
  {
    "id": "cover_19",
    "number": 19,
    "title": "Northern Signal",
    "artist": "Pine Archive",
    "genre": "Electronic",
    "year": 1998,
    "lineage": "IDM / Warp 70s Polaroid",
    "tone": "mid",
    "dominantColor": "#93A38E",
    "files": {
      "1024": "covers/1024/cover_19.jpg",
      "300": "covers/300/cover_19.jpg"
    },
    "tracks": [
      "Pine Clearing",
      "Faded 78",
      "Tape Hiss",
      "Northern Trail",
      "Polaroid Sun",
      "Campfire"
    ]
  },
  {
    "id": "cover_20",
    "number": 20,
    "title": "Shadow Wall",
    "artist": "Elise Moreau",
    "genre": "Rock",
    "year": 1976,
    "lineage": "Mapplethorpe Silver-Gelatin",
    "tone": "mid",
    "dominantColor": "#999999",
    "files": {
      "1024": "covers/1024/cover_20.jpg",
      "300": "covers/300/cover_20.jpg"
    },
    "tracks": [
      "Diagonal Sun",
      "Plaster Wall",
      "Wool Coat",
      "Silver Print",
      "Studio 3",
      "Monologue"
    ]
  },
  {
    "id": "cover_21",
    "number": 21,
    "title": "Orbit Two",
    "artist": "Cosmonaut Club",
    "genre": "Electronic",
    "year": 1979,
    "lineage": "70s Kodachrome Sci-Fi",
    "tone": "light",
    "dominantColor": "#B7AEA5",
    "files": {
      "1024": "covers/1024/cover_21.jpg",
      "300": "covers/300/cover_21.jpg"
    },
    "tracks": [
      "Orbit Two",
      "Amber Visor",
      "Launch Pad",
      "Dust Horizon",
      "Radio Static",
      "Touchdown"
    ]
  },
  {
    "id": "cover_22",
    "number": 22,
    "title": "Marble Days",
    "artist": "Elise Moreau",
    "genre": "Pop",
    "year": 2024,
    "lineage": "Crimson Studio Portrait",
    "tone": "dark",
    "dominantColor": "#882926",
    "files": {
      "1024": "covers/1024/cover_22.jpg",
      "300": "covers/300/cover_22.jpg"
    },
    "tracks": [
      "Crimson Frame",
      "Leather Jacket",
      "Marble Floor",
      "Spotlight",
      "Second Take",
      "Curtain"
    ]
  },
  {
    "id": "cover_23",
    "number": 23,
    "title": "Orbital Study",
    "artist": "Floating Lines",
    "genre": "Electronic",
    "year": 2015,
    "lineage": "Ninja Tune / Minimal Ink",
    "tone": "light",
    "dominantColor": "#F1EAD9",
    "files": {
      "1024": "covers/1024/cover_23.jpg",
      "300": "covers/300/cover_23.jpg"
    },
    "tracks": [
      "Orbital I",
      "Fountain Ink",
      "Ellipse",
      "Rag Paper",
      "Fine Line",
      "Apogee"
    ]
  },
  {
    "id": "cover_24",
    "number": 24,
    "title": "Dusk Flame",
    "artist": "Ashlin Vey",
    "genre": "Folk",
    "year": 2023,
    "lineage": "Surreal Indie Folk Dusk",
    "tone": "dark",
    "dominantColor": "#4D555E",
    "files": {
      "1024": "covers/1024/cover_24.jpg",
      "300": "covers/300/cover_24.jpg"
    },
    "tracks": [
      "Evening Field",
      "Amber Flame",
      "Misty Air",
      "Standing Still",
      "Dusk Watch",
      "Ember"
    ]
  },
  {
    "id": "cover_25",
    "number": 25,
    "title": "Two Moons",
    "artist": "Aurelia",
    "genre": "Ambient",
    "year": 2021,
    "lineage": "4AD / Slate Cyanotype",
    "tone": "light",
    "dominantColor": "#9FA6AC",
    "files": {
      "1024": "covers/1024/cover_25.jpg",
      "300": "covers/300/cover_25.jpg"
    },
    "tracks": [
      "Two Moons",
      "Slate Tide",
      "Periwinkle",
      "Crash & Foam",
      "Cool Gel",
      "Low Swell"
    ]
  },
  {
    "id": "cover_26",
    "number": 26,
    "title": "Tidewater",
    "artist": "Halsa",
    "genre": "Pop",
    "year": 2024,
    "lineage": "Acid Lime Graphic",
    "tone": "mid",
    "dominantColor": "#9BC40B",
    "files": {
      "1024": "covers/1024/cover_26.jpg",
      "300": "covers/300/cover_26.jpg"
    },
    "tracks": [
      "Acid Emblem",
      "Tidewater",
      "Club 04",
      "Lime Strobe",
      "Bassline",
      "Breakbeat"
    ]
  },
  {
    "id": "cover_27",
    "number": 27,
    "title": "Silent Coast",
    "artist": "Harbor Bell",
    "genre": "Folk",
    "year": 2019,
    "lineage": "Silver-Gelatin Post-Rock",
    "tone": "dark",
    "dominantColor": "#3F3F3F",
    "files": {
      "1024": "covers/1024/cover_27.jpg",
      "300": "covers/300/cover_27.jpg"
    },
    "tracks": [
      "Storm Headland",
      "Timber Light",
      "Salt Spray",
      "Foghorn",
      "Darkroom",
      "Silent Coast"
    ]
  },
  {
    "id": "cover_28",
    "number": 28,
    "title": "Soft Afternoon",
    "artist": "Meadowline",
    "genre": "Indie",
    "year": 1994,
    "lineage": "Overexposed 90s Indie 35mm",
    "tone": "light",
    "dominantColor": "#CBB4A1",
    "files": {
      "1024": "covers/1024/cover_28.jpg",
      "300": "covers/300/cover_28.jpg"
    },
    "tracks": [
      "Window Light",
      "Wooden Floor",
      "Back to Back",
      "Sepia Noon",
      "Soft Focus",
      "Late Tea"
    ]
  },
  {
    "id": "cover_29",
    "number": 29,
    "title": "Orange Hour",
    "artist": "Sofia Marin",
    "genre": "Rock",
    "year": 1973,
    "lineage": "Dark Rainbow Prism",
    "tone": "dark",
    "dominantColor": "#302A27",
    "files": {
      "1024": "covers/1024/cover_29.jpg",
      "300": "covers/300/cover_29.jpg"
    },
    "tracks": [
      "Refraction",
      "Glass Prism",
      "Spectrum Beam",
      "Black Velvet",
      "Split Light",
      "Orange Hour"
    ]
  },
  {
    "id": "cover_30",
    "number": 30,
    "title": "Hillside Row",
    "artist": "Orla May",
    "genre": "Folk",
    "year": 2022,
    "lineage": "Pen-and-Ink Indie Folk",
    "tone": "light",
    "dominantColor": "#D1CEC3",
    "files": {
      "1024": "covers/1024/cover_30.jpg",
      "300": "covers/300/cover_30.jpg"
    },
    "tracks": [
      "Hillside Row",
      "Narrow Street",
      "Phone Wires",
      "Sketchbook",
      "Compact Car",
      "Ink Wash"
    ]
  },
  {
    "id": "cover_31",
    "number": 31,
    "title": "Mare",
    "artist": "Mortal Coast",
    "genre": "Dream-Pop",
    "year": 1986,
    "lineage": "4AD / Vaughan Oliver",
    "tone": "mid",
    "dominantColor": "#695046",
    "files": {
      "1024": "covers/1024/cover_31.jpg",
      "300": "covers/300/cover_31.jpg"
    },
    "tracks": [
      "Magnolia",
      "Sea Foam",
      "Plum Shadow",
      "Double Frame",
      "Sepia Drift",
      "Mare"
    ]
  },
  {
    "id": "cover_32",
    "number": 32,
    "title": "Fizz",
    "artist": "The Tangerines",
    "genre": "Pop",
    "year": 2024,
    "lineage": "Bold Yellow Portrait",
    "tone": "mid",
    "dominantColor": "#AE9528",
    "files": {
      "1024": "covers/1024/cover_32.jpg",
      "300": "covers/300/cover_32.jpg"
    },
    "tracks": [
      "Yellow Studio",
      "Side Profile",
      "Fizz Pop",
      "Bright Take",
      "Stereo Mix",
      "Outro"
    ]
  },
  {
    "id": "cover_33",
    "number": 33,
    "title": "Morning Frosted",
    "artist": "SLV-01",
    "genre": "Ambient",
    "year": 2025,
    "lineage": "Frosted Prism Ambient",
    "tone": "light",
    "dominantColor": "#D4D5DA",
    "files": {
      "1024": "covers/1024/cover_33.jpg",
      "300": "covers/300/cover_33.jpg"
    },
    "tracks": [
      "Morning Frost",
      "Ice Prism",
      "Pale Mint",
      "Frosted Glass",
      "SLV-01",
      "Quiet Dawn"
    ]
  },
  {
    "id": "cover_34",
    "number": 34,
    "title": "Monochrome",
    "artist": "Aurelia Duo",
    "genre": "Jazz",
    "year": 1967,
    "lineage": "Classic Jazz Duo",
    "tone": "dark",
    "dominantColor": "#383836",
    "files": {
      "1024": "covers/1024/cover_34.jpg",
      "300": "covers/300/cover_34.jpg"
    },
    "tracks": [
      "Saxophone Duo",
      "Dark Room",
      "Monochrome",
      "Velvet Swing",
      "Midnight Take",
      "Coda"
    ]
  },
  {
    "id": "cover_35",
    "number": 35,
    "title": "Linen Days",
    "artist": "Orla May",
    "genre": "Jazz",
    "year": 2021,
    "lineage": "Black Piano Keys",
    "tone": "dark",
    "dominantColor": "#262626",
    "files": {
      "1024": "covers/1024/cover_35.jpg",
      "300": "covers/300/cover_35.jpg"
    },
    "tracks": [
      "Grand Keys",
      "Ivory & Ebony",
      "Nocturne 09",
      "Pedal Tone",
      "Late Practice",
      "Resonance"
    ]
  },
  {
    "id": "cover_36",
    "number": 36,
    "title": "Slow Static",
    "artist": "Nullset",
    "genre": "Post-Punk",
    "year": 2023,
    "lineage": "Swiss B&W Type",
    "tone": "mid",
    "dominantColor": "#727372",
    "files": {
      "1024": "covers/1024/cover_36.jpg",
      "300": "covers/300/cover_36.jpg"
    },
    "tracks": [
      "Slow Static",
      "White Noise",
      "Swiss Grid",
      "Nullset",
      "Monolith",
      "Signal Lost"
    ]
  },
  {
    "id": "cover_37",
    "number": 37,
    "title": "Marigold",
    "artist": "June Vega",
    "genre": "Jazz",
    "year": 2020,
    "lineage": "B&W Soul Portrait",
    "tone": "dark",
    "dominantColor": "#2E2E2E",
    "files": {
      "1024": "covers/1024/cover_37.jpg",
      "300": "covers/300/cover_37.jpg"
    },
    "tracks": [
      "Warm Portrait",
      "Grain 400",
      "Deep Soul",
      "Quiet Eyes",
      "Vinyl Spin",
      "Marigold"
    ]
  },
  {
    "id": "cover_38",
    "number": 38,
    "title": "Double Exposure",
    "artist": "Aero Glass",
    "genre": "Folk",
    "year": 2018,
    "lineage": "B&W Overpass Film",
    "tone": "mid",
    "dominantColor": "#7A7A7A",
    "files": {
      "1024": "covers/1024/cover_38.jpg",
      "300": "covers/300/cover_38.jpg"
    },
    "tracks": [
      "Concrete Span",
      "Bridge Walk",
      "Guitar Case",
      "Gray Sky",
      "Double Frame",
      "Footsteps"
    ]
  },
  {
    "id": "cover_39",
    "number": 39,
    "title": "Cherry Cola",
    "artist": "Mimi Pop",
    "genre": "Pop",
    "year": 2024,
    "lineage": "Crimson Neon Portrait",
    "tone": "dark",
    "dominantColor": "#531914",
    "files": {
      "1024": "covers/1024/cover_39.jpg",
      "300": "covers/300/cover_39.jpg"
    },
    "tracks": [
      "Neon Glow",
      "Cherry Cola",
      "Red Room",
      "Midnight Pop",
      "Velvet Hook",
      "Fade"
    ]
  }
];
