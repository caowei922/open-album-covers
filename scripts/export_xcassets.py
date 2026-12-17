#!/usr/bin/env python3
"""Export open-album-covers into an Xcode Assets.xcassets folder.

Usage:
    python3 scripts/export_xcassets.py --out path/to/Assets.xcassets --size 1024 --quality 82
"""
import argparse, json, os
from pathlib import Path
from PIL import Image

def main():
    ap = argparse.ArgumentParser(description="Export CC0 album covers into Xcode .imageset folders.")
    ap.add_argument("--out", required=True, help="Target Assets.xcassets directory")
    ap.add_argument("--prefix", default="cover", help="Imageset name prefix (default: cover -> cover_01..cover_39)")
    ap.add_argument("--size", type=int, default=1024, help="Square pixel size (default: 1024, use 300 for watchOS)")
    ap.add_argument("--quality", type=int, default=82, help="JPEG quality 1-95 (default: 82)")
    args = ap.parse_args()

    repo = Path(__file__).resolve().parent.parent
    catalog = json.loads((repo / "catalog.json").read_text(encoding="utf-8"))
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    total = 0
    for item in catalog:
        idx = item["number"]
        name = f"{args.prefix}_{idx:02d}"
        iset = out_dir / f"{name}.imageset"
        iset.mkdir(parents=True, exist_ok=True)
        src = repo / item["files"]["1024"]
        dst = iset / f"{name}.jpg"
        Image.open(src).convert("RGB").resize((args.size, args.size), Image.Resampling.LANCZOS).save(
            dst, "JPEG", quality=args.quality, optimize=True
        )
        total += dst.stat().st_size
        (iset / "Contents.json").write_text(json.dumps({
            "images": [{"filename": f"{name}.jpg", "idiom": "universal", "scale": "1x"}],
            "info": {"author": "xcode", "version": 1}
        }, indent=2))
    print(f"Exported {len(catalog)} imagesets ({args.size}px) to {out_dir} ({total/1024/1024:.2f} MB)")

if __name__ == "__main__":
    main()
