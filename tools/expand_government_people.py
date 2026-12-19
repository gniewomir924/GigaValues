#!/usr/bin/env python3
"""Expand the government portrait pool with notable people from Wikidata.

Wikidata supplies identity and occupation metadata only. The generated entries
are broad portfolio candidates, not claims that a person endorsed a quiz value.
Specific ideological matches remain in the hand-curated records.
"""
import json, re, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "government_people.json"
ENDPOINT = "https://query.wikidata.org/sparql"
UA = "GigaValuesGovernmentPool/1.0 (educational project)"
TARGET = 500
OCCUPATIONS = {
    "Q188094": ("economist", ["economics", "resource_management"]),
    "Q4964182": ("philosopher", ["philosophy", "culture"]),
    "Q82955": ("politician", ["authority", "culture"]),
    "Q193391": ("diplomat", ["foreign"]),
    "Q901": ("scientist", ["technology"]),
    "Q81096": ("engineer", ["technology", "infrastructure"]),
    "Q185351": ("jurist", ["social_control", "authority"]),
    "Q15253558": ("activist", ["social_change", "culture"]),
    "Q49757": ("writer", ["culture", "philosophy"]),
    "Q483501": ("artist", ["culture"]),
    "Q212980": ("sociologist", ["culture", "social_change"]),
    "Q201788": ("historian", ["philosophy", "culture"]),
    "Q1930187": ("journalist", ["culture", "foreign"]),
    "Q42973": ("architect", ["infrastructure", "technology"]),
    "Q205375": ("inventor", ["technology"]),
    "Q189290": ("military_officer", ["foreign", "authority"]),
}
def fetch():
    ids = " ".join("wd:" + q for q in OCCUPATIONS)
    query = f"""SELECT ?person ?personLabel ?occupation ?occupationLabel ?sitelinks WHERE {{
      VALUES ?occupation {{ {ids} }}
      ?person wdt:P31 wd:Q5; wdt:P106 ?occupation; wikibase:sitelinks ?sitelinks.
      FILTER(?sitelinks >= 8)
      SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". }}
    }} ORDER BY DESC(?sitelinks) LIMIT 1200"""
    url = ENDPOINT + "?" + urllib.parse.urlencode({"query": query, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/sparql-results+json"})
    with urllib.request.urlopen(req, timeout=90) as response:
        return json.loads(response.read().decode("utf-8"))["results"]["bindings"]

def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    people = data.setdefault("people", [])
    existing = {p["id"] for p in people}
    by_qid = {}
    for row in fetch():
        qid = row["person"]["value"].rsplit("/", 1)[-1]
        if qid in existing:
            continue
        occ = row["occupation"]["value"].rsplit("/", 1)[-1]
        if occ not in OCCUPATIONS:
            continue
        role, cats = OCCUPATIONS[occ]
        name = row["personLabel"]["value"].strip()
        if not name or name.startswith("Q") or len(name) > 90:
            continue
        candidate = by_qid.setdefault(qid, {
            "id": "wd_" + qid.lower(),
            "name": name,
            "association": "Wikidata lists this person as a " + role + ". This is a broad portfolio candidate, not an endorsement of a specific policy.",
            "values": [],
            "ideologies": [],
            "categories": [],
            "commonsSearch": name + " portrait",
            "wikidata": "https://www.wikidata.org/wiki/" + qid,
            "candidatePool": True
        })
        for category in cats:
            if category not in candidate["categories"]:
                candidate["categories"].append(category)
    added = sorted(by_qid.values(), key=lambda p: p["name"].casefold())[:max(0, TARGET - len(people))]
    people.extend(added)
    data["version"] = max(2, int(data.get("version", 1)))
    data["candidatePoolTarget"] = TARGET
    data["candidatePoolSource"] = "Wikidata; occupation-based broad portfolio candidates"
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Added {len(added)} candidates; database now contains {len(people)} people.")
    if len(people) < TARGET:
        print("Wikidata returned fewer than 500 eligible entries; the workflow can be rerun later.")

if __name__ == "__main__":
    main()
