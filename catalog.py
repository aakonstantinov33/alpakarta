"""Экспорт и проверка статического каталога на Python 3.9+ без внешних зависимостей."""
import argparse
from calendar import monthrange
from datetime import date
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PREFIX = "window.PLACES="
def link(value):
    if not isinstance(value, str) or not value.startswith("https://"):
        return False
    u = urlsplit(value)
    return bool(u.hostname and "." in u.hostname and not u.username and not u.password
                and not any(c in value for c in ('\r','\n','\t','\\','"','<','>')))

def validate(rows):
    if not isinstance(rows, list) or not rows:
        raise ValueError("Нужен непустой массив карточек")
    seen = set()
    for index, row in enumerate(rows,1):
        def require(condition,field):
            if not condition:
                raise ValueError(f"Запись {index}, проверьте поле {field}")
        require(isinstance(row,dict), "карточка")
        key = row.get("id","")
        require(isinstance(key,str) and re.fullmatch(r"[a-zA-Z0-9_-]+",key) and key not in seen,"id")
        seen.add(key)
        for k in ("n","r"):
            require(isinstance(row.get(k),str) and row[k].strip(),k)
        for k,lo,hi in (("x", 18, 194),("y", 40, 85)):
            require(type(row.get(k)) in (int,float) and lo<=row[k]<=hi,k)
        require(row.get("k") in ("zoo","pet","farm","hotel","glamp","base","tour","rest","park"),"k")
        require(type(row.get("u"))==int and 1<=row["u"]<=3,"u")
        reason = row.get("b")
        require((isinstance(reason,str) and reason.strip()) or (type(reason)==int and 1<=reason<=9),"b")
        for k in ("a","p","p2","e","aliases"):
            if k in row:
                require(isinstance(row[k],str) and row[k].strip() and not re.search(r"[\r\n]",row[k]),k)
        if "p" in row:
            require(re.fullmatch(r"[+0-9 ()-]{10,30}",row["p"]),"p")
        if "p2" in row:
            require("p" in row and re.fullmatch(r"[+0-9 ()-]{10,30}",row["p2"]),"p2")
        if "e" in row:
            require(re.fullmatch(r"[\w.+-]+@[\w.-]+\.[\w-]{2,20}",row["e"]),"e")
        for k in ("w","source","about","catalog","moreSource","interestSource","lodgingSource"):
            if k in row:
                require(link(row[k]),k)
        require("source" in row or re.fullmatch(r"[nwr]\d+",key),"source")
        if "i" in row:
            require(isinstance(row["i"],list) and 1<=len(row["i"])<=2 and all(map(link,row["i"])),"i")
        if "features" in row:
            require(isinstance(row["features"], list) and bool(row["features"]), "features")
            for item in row["features"]:
                require(isinstance(item, dict) and link(item.get("source"))
                        and isinstance(item.get("items"), list) and bool(item["items"])
                        and all(isinstance(value, str) and value.strip() for value in item["items"]), "features")
        if "contactSources" in row:
            require(isinstance(row["contactSources"], dict)
                    and all(k in ("p", "e") and row.get(k) and link(v)
                            for k, v in row["contactSources"].items()), "contactSources")
        if "attendanceReports" in row:
            require(isinstance(row["attendanceReports"], list) and bool(row["attendanceReports"]), "attendanceReports")
            for report in row["attendanceReports"]:
                require(isinstance(report, dict) and link(report.get("source"))
                        and type(report.get("count")) == int and report["count"] > 0
                        and all(isinstance(report.get(k), str) and report[k].strip()
                                for k in ("label", "publisher", "note")), "attendance report")
                if "year" in report:
                    require(type(report["year"]) == int and 2000 <= report["year"] <= 2100, "attendance report year")
                else:
                    try:
                        start = date.fromisoformat(report["start"])
                        end = date.fromisoformat(report["end"])
                    except (KeyError, TypeError, ValueError):
                        require(False, "attendance report dates")
                    require(end > start and start.day == 1
                            and end.day == monthrange(end.year, end.month)[1], "attendance report period")
        if "attendance" in row:
            report = row["attendance"]
            require(row["k"] == "park" and isinstance(report, dict)
                    and link(report.get("source")), "attendance")
            if report.get("method") == "estimate":
                require(report.get("group") in ("urban", "nature", "national", "theme")
                        and all(type(report.get(k)) == int for k in ("day", "lo", "hi"))
                        and 0 < report["lo"] <= report["day"] <= report["hi"], "attendance estimate")
                if report["group"] == "urban":
                    require(0 < report.get("share", 0) <= 1
                            and report.get("rate", 0) > 0 and report.get("factor", 0) >= 1,
                            "attendance urban factors")
                else:
                    require(type(report.get("peers")) == int and report["peers"] > 0,
                            "attendance comparison sample")
            elif "annual" in report:
                period = report.get("year", report.get("reported"))
                require(type(report.get("annual")) == int and report["annual"] > 0
                        and type(period) == int and 2000 <= period <= 2100, "attendance annual")
            else:
                try:
                    start = date.fromisoformat(report["start"])
                    end = date.fromisoformat(report["end"])
                except (KeyError, TypeError, ValueError):
                    require(False, "attendance dates")
                require(type(report.get("count")) == int and report["count"] > 0
                        and end > start and start.day == 1
                        and end.day == monthrange(end.year, end.month)[1], "attendance period")
        if "v" in row:
            require(row["v"]==1 and "w" in row,"v")

def preview(rows):
    # The first frame shows entries near the default map center while the full catalog loads.
    nearby = [
        row for row in rows
        if abs(row["x"] - 37.61) <= 2.4 and abs(row["y"] - 55.78) <= 1.15
    ]
    data = json.dumps(nearby, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    return "window.PREVIEW_PLACES=" + data + ";\n"


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command",choices=["export","check","build","preview"])
    parser.add_argument("file",type=Path)
    args=parser.parse_args()
    if args.command in ("export", "preview"):
        data=(ROOT/"app/places.js").read_text(encoding="utf-8").strip()
        rows=json.loads(data.removeprefix(PREFIX).removesuffix(";"))
    else:
        rows=json.loads(args.file.read_text(encoding="utf-8-sig"))
    validate(rows)
    print("Карточек проверено",len(rows))
    if args.command=="export":
        with args.file.open("x",encoding="utf-8") as out:
            json.dump(rows,out,ensure_ascii=False,indent=2)
    if args.command=="preview":
        args.file.write_text(preview(rows), encoding="utf-8")
    if args.command=="build":
        data=json.dumps(rows,ensure_ascii=False,separators=(",",":")).replace("<","\\u003c")
        with (ROOT/"places.updated.js").open("x",encoding="utf-8") as out:
            out.write(PREFIX+data+";")
