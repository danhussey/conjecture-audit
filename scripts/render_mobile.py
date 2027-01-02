"""Render the responsive overview sources and their feed previews offline.

Requires Chromium, Playwright for Python and Pillow. Run from the repo root.
"""
from io import BytesIO
from pathlib import Path
from shutil import which
from urllib.parse import urlparse

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'
OUT = ASSETS / 'mobile'
WIDTH = 320
SCALE = 3


def local_asset(route):
    path = (ASSETS / urlparse(route.request.url).path.lstrip('/')).resolve()
    if path.is_relative_to(ASSETS) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()


def main():
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=which('chromium') or which('google-chrome'))
        page = browser.new_page(viewport={'width': WIDTH, 'height': 800},
                                device_scale_factor=SCALE, offline=True)
        page.route('**/*', local_asset)
        for file in sorted((ASSETS / 'explainers').glob('*-mobile.html')):
            page.goto('https://local.invalid/explainers/' + file.name)
            page.evaluate('document.fonts.ready')
            assert page.evaluate("[...document.fonts].every(f => f.status === 'loaded')")
            for width in (430, 390, 360, WIDTH):
                page.set_viewport_size({'width': width, 'height': 800})
                assert page.evaluate('document.body.scrollWidth') == width, (width, file)
                overlaps = page.evaluate("""() => [...document.querySelectorAll("svg")].flatMap(svg => {
                  const labels = [...svg.querySelectorAll("text")];
                  return labels.filter((t,i) => {
                    const a = t.getBoundingClientRect();
                    return labels.slice(i+1).some(u => {
                      const b = u.getBoundingClientRect();
                      return Math.min(a.right,b.right) - Math.max(a.left,b.left) > 1 &&
                             Math.min(a.bottom,b.bottom) - Math.max(a.top,b.top) > 1;
                    });
                  }).map(t => t.textContent);
                })""")
                assert not overlaps, (file, width, overlaps)
            image = Image.open(BytesIO(page.screenshot(full_page=True))).convert('RGB')
            end = round(page.locator('header').bounding_box()['height'] * SCALE)
            assert image.width == WIDTH * SCALE and 0 < end < image.height
            image.save(OUT / (file.stem + '.png'))
            image.save(OUT / (file.stem + '.webp'), quality=92, method=5)
            image.crop((0, 0, image.width, end)).save(
                OUT / (file.stem + '-preview.webp'), quality=92, method=5)
            print(file.name, image.size, 'preview height', end, flush=True)
        browser.close()


if __name__ == '__main__':
    main()
