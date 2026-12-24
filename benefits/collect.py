#!/usr/bin/env python3
"""행정안전부 '대한민국 공공서비스(혜택) 정보' API를 받아 지역별 JSON으로 저장한다.
사용: DATA_GO_KR_KEY=<인증키> python3 collect.py   (키를 프록시가 넣어 주면 생략 가능)
"""
import datetime, json, os, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

BASE = "https://api.odcloud.kr/api/gov24/v3/"
OUT = Path(__file__).parent / "app" / "data"
SIDO = {"서울": ["서울"], "부산": ["부산"], "대구": ["대구"], "인천": ["인천"], "전남광주": ["전남광주", "광주광역시", "전라남도"],
        "대전": ["대전"], "울산": ["울산"], "세종": ["세종"], "경기": ["경기도"], "강원": ["강원"],
        "충북": ["충청북도"], "충남": ["충청남도"], "전북": ["전북", "전라북도"],
        "경북": ["경상북도"], "경남": ["경상남도"], "제주": ["제주"]}
FIELDS = {"id": "서비스ID", "n": "서비스명", "s": "서비스목적요약", "f": "서비스분야", "o": "소관기관명",
          "u": "사용자구분", "url": "상세조회URL", "due": "신청기한", "how": "신청방법",
          "tel": "전화문의", "c": "지원내용", "t": "지원대상", "crit": "선정기준", "k": "지원유형", "v": "조회수", "reg": "등록일시"}


def fetch_all(name):
    rows, page = [], 1
    while True:
        url = BASE + name + "?" + urllib.parse.urlencode({"page": page, "perPage": 500, "returnType": "JSON"})
        req = urllib.request.Request(url, headers={
            "Authorization": "Infuser " + os.environ.get("DATA_GO_KR_KEY", "placeholder")})
        for attempt in range(4):
            try:
                body = json.load(urllib.request.urlopen(req, timeout=60))
                break
            except urllib.error.HTTPError as e:
                if e.code < 500 or attempt == 3:
                    sys.exit(f"{name} {page}쪽: HTTP {e.code} {e.read()[:200].decode(errors='replace')}")
            except OSError as e:
                if attempt == 3:
                    sys.exit(f"{name} {page}쪽: {e}")
            time.sleep(2 ** attempt)
        if "data" not in body:
            sys.exit(f"{name}: 예상과 다른 응답 {str(body)[:200]}")
        rows += body["data"]
        print(f"{name}: {len(rows)}/{body['totalCount']}", flush=True)
        if len(rows) >= body["totalCount"]:
            return rows
        if not body["data"]:
            sys.exit(f"{name}: 전체 {body['totalCount']}건 중 {len(rows)}건만 받아 중단")
        page += 1


def region(org):
    org = re.sub(r"^(\(재\)|재단법인)\s*", "", org)
    for key, prefixes in SIDO.items():
        if any(org.startswith(p) for p in prefixes):
            return key
    return "전국"


def clip(v, n=360):
    v = re.sub(r"[ \t]+", " ", re.sub(r"\s*\n\s*", "\n", str(v))).strip()
    return v if len(v) <= n else v[:n].rstrip() + "…"


INCOME = re.compile(r"(?:소득|급여|연봉)[^○\n]{0,50}?(\d[\d,.]*)\s*(천\s*만|백\s*만|만|억)\s*원?\s*(?:이하|미만|이내|까지|\))[^○\n]{0,25}")


def income(s):
    """본문에서 연 소득 상한으로 보이는 구절을 뽑는다 (화면 본문은 잘리므로 따로 보여 준다)."""
    found = []
    for f in ("지원대상", "선정기준", "지원내용"):
        for m in INCOME.finditer(s.get(f) or ""):
            unit = {"천만": 1000, "백만": 100, "만": 1, "억": 10000}[re.sub(r"\s", "", m[2])]
            n = m[1].replace(",", "").strip(".")
            if n.replace(".", "", 1).isdigit() and 2000 <= float(n) * unit <= 20000:
                text = re.sub(r"\s+", " ", m[0]).strip()
                if not any(text in x for x in found):
                    found.append(text)
    return found[:3]


def build(services, conditions):
    cond = {c["서비스ID"]: c for c in conditions}
    groups = {k: [] for k in ["전국", *SIDO]}
    # 지역 공단·재단은 이름에 지역이 없을 수 있어, 같은 기관코드를 쓰는 지자체에서 지역을 얻는다
    where = {}
    for s in services:
        if s.get("소관기관유형") in ("시군구", "광역시도"):
            name = s["소관기관명"].split()
            where[s["소관기관코드"]] = (region(name[0]), name[1] if len(name) > 1 else "")
    for s in services:
        r = {k: (s[f] if k == "v" else clip(s[f])) for k, f in FIELDS.items() if s.get(f) not in (None, "")}
        if inc := income(s):
            r["inc"] = inc
        c = cond.get(s["서비스ID"])
        if c:
            r["j"] = [k[2:] for k, v in c.items() if k.startswith("JA") and v == "Y"]
            r["a"] = [c.get("JA0110"), c.get("JA0111")]
        key, city = where.get(s.get("소관기관코드"), (region(r.get("o", "")), ""))
        if city:
            r["city"] = city
        groups[key].append(r)
    return groups


def main():
    services = fetch_all("serviceList")
    groups = build(services, fetch_all("supportConditions"))
    OUT.mkdir(parents=True, exist_ok=True)
    # 알림 확인용 전체 본문. 게시하지 않는다
    full = {s["서비스ID"]: [s.get(f) or "" for f in ("지원대상", "선정기준", "지원내용")] for s in services}
    (OUT / "full.json").write_text(json.dumps(full, ensure_ascii=False), encoding="utf-8")
    names = {k: f"r{i}.json" for i, k in enumerate(groups)}
    for k, rows in groups.items():
        text = "[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in rows) + "\n]"
        (OUT / names[k]).write_text(text, encoding="utf-8")
        print(k, len(rows))
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
    meta = {"date": today, "files": names, "count": {k: len(v) for k, v in groups.items()}}
    (OUT / "meta.json").write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
