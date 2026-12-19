#!/usr/bin/env python3
"""Download portrait candidates for GigaValues from Wikimedia Commons."""
import json, re, time, urllib.parse, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "government_people.json"
OUT = ROOT / "images" / "government"
API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "GigaValuesGovernmentPortraitBot/1.0 (educational project)"}
def request_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))
def slug(value):
    return re.sub(r"[^a-z0-9_-]+", "_", value.lower()).strip("_")
def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    changed = False
    for person in data.get("people", []):
        if person.get("image") and (ROOT / person["image"]).exists():
            continue
        params = {"action":"query","generator":"search","gsrsearch":"filetype:bitmap " + (person.get("commonsSearch") or person["name"] + " portrait"),"gsrnamespace":6,"gsrlimit":12,"prop":"imageinfo","iiprop":"url|extmetadata","iiurlwidth":640,"format":"json"}
        try:
            result = request_json(API + "?" + urllib.parse.urlencode(params))
            pages = (result.get("query") or {}).get("pages") or {}
            selected = None
            for page in sorted(pages.values(), key=lambda p:p.get("title","")):
                info = (page.get("imageinfo") or [{}])[0]
                meta = info.get("extmetadata") or {}
                license_name = (meta.get("LicenseShortName") or {}).get("value","").strip()
                if info.get("thumburl") and license_name and license_name.lower() not in {"unknown","fair use"}:
                    selected = (page, info, meta, license_name); break
            if not selected:
                print("No clearly licensed portrait found:", person["name"]); continue
            page, info, meta, license_name = selected
            req = urllib.request.Request(info.get("thumburl") or info["url"], headers=HEADERS)
            with urllib.request.urlopen(req, timeout=45) as response:
                payload = response.read()
                content_type = response.headers.get("Content-Type","").lower()
            ext = ".png" if "png" in content_type else ".webp" if "webp" in content_type else ".jpg"
            filename = slug(person["id"]) + ext
            (OUT / filename).write_bytes(payload)
            person["image"] = "images/government/" + filename
            person["source"] = page.get("title","")
            person["license"] = license_name
            person["artist"] = (meta.get("Artist") or {}).get("value","")
            person["sourceUrl"] = info.get("descriptionurl","")
            changed = True
            print("Downloaded:", person["name"], "->", filename)
            time.sleep(0.35)
        except Exception as exc:
            print("Could not fetch", person.get("name","unknown"), ":", exc)
    if changed:
        DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Portrait scan complete.")
if __name__ == "__main__":
    main()
