"""
Stage 2 image fetcher for Travel Explorer.

Downloads destination main + gallery photography from Wikimedia/Wikipedia
(via the Wikipedia page-image API), the same sourcing approach used in
Stage 1, so the site keeps working offline with no runtime hotlinking.

Usage:
    python scripts/fetch_images.py

Writes images into src/assets/images/ and a manifest to
scripts/image-manifest.json with the resolved file names and dimensions.
Existing files are skipped, so the script is safe to re-run.
"""

import json
import os
import sys
import time
import urllib.parse
import urllib.request

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGE_DIR = os.path.join(PROJECT_ROOT, "src", "assets", "images")
MANIFEST_PATH = os.path.join(PROJECT_ROOT, "scripts", "image-manifest.json")

API = "https://en.wikipedia.org/w/api.php"
HEADERS = {"User-Agent": "TravelExplorer/0.2 (local development; contact: none)"}

# slug -> Wikipedia article title. "kind" is metadata only.
TARGETS = [
    # New destination mains
    {"slug": "marrakech", "title": "Marrakesh", "kind": "main"},
    {"slug": "lisbon", "title": "Lisbon", "kind": "main"},
    {"slug": "hanoi", "title": "Hanoi", "kind": "main"},
    {"slug": "reykjavik", "title": "Reykjavík", "kind": "main"},
    {"slug": "patagonia", "title": "Fitz Roy", "kind": "main"},
    # Gallery images (2 per destination)
    {"slug": "bali-ubud", "title": "Ubud", "kind": "gallery"},
    {"slug": "bali-tanah-lot", "title": "Tanah Lot", "kind": "gallery"},
    {"slug": "kyoto-fushimi-inari", "title": "Fushimi Inari-taisha", "kind": "gallery"},
    {"slug": "kyoto-kinkaku-ji", "title": "Kinkaku-ji", "kind": "gallery"},
    {"slug": "paris-eiffel-tower", "title": "Eiffel Tower", "kind": "gallery"},
    {"slug": "paris-louvre", "title": "Louvre", "kind": "gallery"},
    {"slug": "santorini-oia", "title": "Oia, Greece", "kind": "gallery"},
    {"slug": "santorini-fira", "title": "Fira", "kind": "gallery"},
    {"slug": "swiss-alps-matterhorn", "title": "Matterhorn", "kind": "gallery"},
    {"slug": "swiss-alps-jungfraujoch", "title": "Jungfraujoch", "kind": "gallery"},
    {"slug": "cappadocia-goreme", "title": "Göreme", "kind": "gallery"},
    {"slug": "cappadocia-uchisar", "title": "Uçhisar", "kind": "gallery"},
    {"slug": "amalfi-positano", "title": "Positano", "kind": "gallery"},
    {"slug": "amalfi-ravello", "title": "Ravello", "kind": "gallery"},
    {"slug": "marrakech-jemaa-el-fnaa", "title": "Jemaa el-Fnaa", "kind": "gallery"},
    {"slug": "marrakech-koutoubia", "title": "Kutubiyya Mosque", "kind": "gallery"},
    {"slug": "lisbon-belem-tower", "title": "Belém Tower", "kind": "gallery"},
    {"slug": "lisbon-jeronimos", "title": "Jerónimos Monastery", "kind": "gallery"},
    {"slug": "hanoi-hoan-kiem", "title": "Hoàn Kiếm Lake", "kind": "gallery"},
    {"slug": "hanoi-temple-of-literature", "title": "Temple of Literature, Hanoi", "kind": "gallery"},
    {"slug": "reykjavik-hallgrimskirkja", "title": "Hallgrímskirkja", "kind": "gallery"},
    {"slug": "reykjavik-gullfoss", "title": "Gullfoss", "kind": "gallery"},
    {"slug": "patagonia-perito-moreno", "title": "Perito Moreno Glacier", "kind": "gallery"},
    {"slug": "patagonia-fitz-roy", "title": "Fitz Roy", "kind": "gallery"},
]

ALLOWED_EXTS = {"jpg", "jpeg", "png", "webp"}


def api_get(params, attempts=6):
    query = dict(params)
    query["format"] = "json"
    url = API + "?" + urllib.parse.urlencode(query)
    delay = 8
    for attempt in range(1, attempts + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as res:
                return json.loads(res.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            if err.code in (429, 500, 502, 503) and attempt < attempts:
                wait = delay
                retry_after = err.headers.get("Retry-After")
                if retry_after and retry_after.isdigit():
                    wait = max(wait, int(retry_after))
                print(f"  HTTP {err.code}, retrying in {wait}s "
                      f"(attempt {attempt}/{attempts})", flush=True)
                time.sleep(wait)
                delay = min(delay * 2, 60)
                continue
            raise
    raise RuntimeError("API request failed after retries")


def download(url, path, attempts=6):
    delay = 8
    for attempt in range(1, attempts + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=120) as res:
                data = res.read()
            with open(path, "wb") as fh:
                fh.write(data)
            return len(data)
        except urllib.error.HTTPError as err:
            if err.code in (429, 500, 502, 503) and attempt < attempts:
                wait = delay
                retry_after = err.headers.get("Retry-After")
                if retry_after and retry_after.isdigit():
                    wait = max(wait, int(retry_after))
                print(f"  HTTP {err.code}, retrying in {wait}s "
                      f"(attempt {attempt}/{attempts})", flush=True)
                time.sleep(wait)
                delay = min(delay * 2, 60)
                continue
            raise
    raise RuntimeError("Download failed after retries")


def fetch_target(target):
    slug = target["slug"]
    data = api_get({
        "action": "query",
        "titles": target["title"],
        "prop": "pageimages",
        "pithumbsize": "1600",
    })
    pages = data.get("query", {}).get("pages", {})
    if not pages:
        raise RuntimeError("no page in API response")
    page = next(iter(pages.values()))
    thumb = page.get("thumbnail")
    if not thumb or not thumb.get("source"):
        raise RuntimeError("no page image available")
    source = thumb["source"].split("?")[0]
    ext = source.rsplit(".", 1)[-1].lower()
    if ext not in ALLOWED_EXTS:
        raise RuntimeError(f"unsupported image extension: {ext}")
    out_path = os.path.join(IMAGE_DIR, f"{slug}.{ext}")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 0:
        print(f"  already exists, skipping: {slug}.{ext}", flush=True)
        return {
            "slug": slug,
            "title": target["title"],
            "kind": target["kind"],
            "file": f"{slug}.{ext}",
            "width": thumb.get("width"),
            "height": thumb.get("height"),
            "source": source,
            "skipped": True,
        }
    size = download(source, out_path)
    print(f"  saved {slug}.{ext} ({size // 1024} KB)", flush=True)
    return {
        "slug": slug,
        "title": target["title"],
        "kind": target["kind"],
        "file": f"{slug}.{ext}",
        "width": thumb.get("width"),
        "height": thumb.get("height"),
        "source": source,
        "skipped": False,
    }


def main():
    os.makedirs(IMAGE_DIR, exist_ok=True)
    manifest = []
    failures = []
    for target in TARGETS:
        print(f"Fetching {target['slug']} ({target['title']})...", flush=True)
        try:
            manifest.append(fetch_target(target))
        except Exception as err:  # noqa: BLE001 - log and continue
            print(f"  FAILED: {err}", flush=True)
            failures.append({"slug": target["slug"], "title": target["title"],
                             "error": str(err)})
        time.sleep(4)
    with open(MANIFEST_PATH, "w", encoding="utf-8") as fh:
        json.dump({"fetched": manifest, "failures": failures}, fh,
                  indent=2, ensure_ascii=False)
    print(f"\nDone. {len(manifest)} fetched, {len(failures)} failed.",
          flush=True)
    if failures:
        for failure in failures:
            print(f"  - {failure['slug']}: {failure['error']}", flush=True)
        sys.exit(1)


if __name__ == "__main__":
    main()
