"""Crop top icon from Teaora logo and export small rounded PNG favicons."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "favicon.jpg"
OUT_DIR = ROOT / "public"


def rounded_square(img: Image.Image, size: int, radius: int) -> Image.Image:
    img = img.resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def main() -> None:
    im = Image.open(SRC).convert("RGBA")
    w, h = im.size
    crop_h = int(h * 0.44)
    side = min(w, crop_h)
    left = (w - side) // 2
    icon = im.crop((left, 0, left + side, crop_h))

    for size, name, radius in (
        (32, "favicon.png", 6),
        (48, "favicon-48.png", 8),
        (192, "apple-touch-icon.png", 28),
    ):
        out = rounded_square(icon, size, radius)
        out.save(OUT_DIR / name, optimize=True)

    print("Wrote favicon.png, favicon-48.png, apple-touch-icon.png")


if __name__ == "__main__":
    main()