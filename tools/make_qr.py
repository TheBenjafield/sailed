"""Write a QR code PNG for a Sailed session, to drop onto a slide or print.

The presenter screen draws its own QR code, so this is only for a slide or a printed sheet.

Usage (from the repo root):
    python tools/make_qr.py <session> [base_url]

Writes _qr/<session>.png (gitignored, regenerable) at 1200 px with a white quiet zone.
base_url defaults to the live site, https://thebenjafield.github.io/sailed/
"""
import re
import sys
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_M

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    session = sys.argv[1].lower()
    if not re.fullmatch(r"[a-z0-9]{4,16}", session):
        sys.exit("session must be 4 to 16 lower-case letters or digits")
    base = sys.argv[2] if len(sys.argv) > 2 else "https://thebenjafield.github.io/sailed/"
    url = base.rstrip("/") + "/?s=" + session

    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_M, border=4, box_size=10)
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#14202b", back_color="white").convert("RGB")
    img = img.resize((1200, 1200), resample=0)  # nearest neighbour keeps the modules sharp

    out = ROOT / "_qr" / (session + ".png")
    out.parent.mkdir(exist_ok=True)
    img.save(out)
    print(out)
    print(url)


if __name__ == "__main__":
    main()
