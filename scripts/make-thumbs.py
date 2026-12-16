"""Small previews of the top of each store capture, for the moving wall in the home banner.
Run after capture-stores.mjs: python3 scripts/make-thumbs.py (needs Pillow)."""
import glob
import os
from PIL import Image

os.makedirs("public/images/stores/thumbs", exist_ok=True)
for path in glob.glob("public/images/stores/*.jpg"):
    slug = os.path.splitext(os.path.basename(path))[0]
    im = Image.open(path).convert("RGB")
    top = im.crop((0, 0, im.width, min(im.height, int(im.width * 0.72))))
    top.thumbnail((440, 440), Image.LANCZOS)
    top.save(f"public/images/stores/thumbs/{slug}.webp", quality=72)
    print("thumb", slug, top.size)
