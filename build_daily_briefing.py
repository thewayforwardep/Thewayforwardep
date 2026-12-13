#!/usr/bin/env python3
"""
Automated 6:00 AM Daily Regional News & Briefing Builder for https://thewayforwardep.org
Runs automatically via GitHub Actions (zero cost, zero external packages required).
Pulls fresh Google News RSS across Eagle Pass (Maverick Co.) and 8 neighboring MRGDC counties, ERCOT grid, and Rio Grande water,
and writes daily_briefing.json so index.html always has fresh server-fetched headlines + live browser sync.
"""
import datetime
import json
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

QUERIES = [
    ("eagle_pass", "Eagle Pass OR Maverick County Texas"),
    ("eagle_pass", "ERCOT grid data centers OR Rio Grande water Amistad"),
    ("del_rio", "Del Rio Val Verde County Texas"),
    ("uvalde", "Uvalde County Texas infrastructure water"),
    ("carrizo", "Carrizo Springs Dimmit County Texas"),
    ("crystal_city", "Crystal City Zavala County Texas"),
    ("cotulla", "Cotulla La Salle County Texas"),
    ("leakey", "Leakey Real County Texas Frio River"),
    ("brackettville", "Brackettville Kinney County Texas"),
    ("rocksprings", "Rocksprings Edwards County Texas"),
]

def fetch_rss(county_id, q):
    url = "https://news.google.com/rss/search?q=" + urllib.parse.quote(q + " when:14d") + "&hl=en-US&gl=US&ceid=US:en"
    req = urllib.request.Request(url, headers={"User-Agent": "TheWayForwardEP-DailyBriefing/1.0"})
    out = []
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            xml_bytes = resp.read()
        root = ET.fromstring(xml_bytes)
        for item in root.findall(".//item")[:4]:
            title = (item.findtext("title") or "").strip()
            link = (item.findtext("link") or "").strip()
            pub = (item.findtext("pubDate") or "").strip()
            src_el = item.find("source")
            source = (src_el.text.strip() if src_el is not None and src_el.text else "Regional News Wire")
            if title and link:
                out.append({
                    "countyId": county_id,
                    "title": title,
                    "link": link,
                    "date": pub[:16] if pub else datetime.date.today().isoformat(),
                    "source": source,
                })
    except Exception:
        pass
    return out

def main():
    seen = set()
    items = []
    for cid, q in QUERIES:
        for row in fetch_rss(cid, q):
            key = row["title"].lower()[:65]
            if key not in seen:
                seen.add(key)
                items.append(row)
    payload = {
        "generatedAtUtc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "count": len(items),
        "items": items[:28],
    }
    with open("daily_briefing.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    print("Wrote daily_briefing.json with", len(payload["items"]), "headlines.")

if __name__ == "__main__":
    main()
