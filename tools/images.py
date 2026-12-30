"""Optional helper. Run it after you replace pictures in /img:

    python tools/images.py

It writes the .webp copy of every .jpg in /img and checks the sizes,
then packs press/apocalypse-imminent-press-kit.zip (key art, screenshots, logo, fact sheet).
Needs Python 3 and Pillow (pip install pillow). The website itself does not need this.
"""
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "img"
SIZES = {"city": (1100, 618), "perks": (1330, 748), "hero": (2560, 1440), "hero-tall": (1080, 1312), "key": (2560, 1440), "key-tall": (1080, 1600), "og": (1200, 630)}


def make_zip():
    """The press kit. hero.jpg is the key art without the name."""
    press = ROOT / "press"
    files = [(IMG / "key.jpg", "key-art/key.jpg"), (IMG / "key-tall.jpg", "key-art/key-tall.jpg"), (IMG / "hero.jpg", "key-art/key-plain.jpg")]
    files += [(shot, f"screenshots/{shot.name}") for shot in sorted(IMG.glob("shot*.jpg"))]
    files += [(logo, f"logo/{logo.name}") for logo in sorted(press.glob("apocalypse-imminent-logo.*"))]
    files.append((press / "fact-sheet.txt", "fact-sheet.txt"))
    target = press / "apocalypse-imminent-press-kit.zip"
    with ZipFile(target, "w", ZIP_STORED) as kit:
        for source, name in files:
            kit.writestr(ZipInfo("apocalypse-imminent-press-kit/" + name), source.read_bytes())
    print(f"{target.name}  {len(files)} files, {target.stat().st_size / 1e6:.1f} MB (the size is written in press/index.html)")


def main():
    for jpg in sorted(IMG.glob("*.jpg")):
        with Image.open(jpg) as im:
            want = SIZES.get(jpg.stem, (1920, 1080))
            note = "" if im.size == want else f"   note: expected {want[0]}x{want[1]}"
            if jpg.stem != "og":
                im.convert("RGB").save(jpg.with_suffix(".webp"), quality=80, method=6)
            print(f"{jpg.name}  {im.width}x{im.height}{note}")
    make_zip()


if __name__ == "__main__":
    main()
