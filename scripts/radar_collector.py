"""
CosmosX Radar Collector (Human-in-the-loop)
-------------------------------------------
Собирает свежие материалы из открытых RSS/Atom-источников по робототехнике,
компьютерному зрению, ИИ-инструментам и экономике ИИ и сохраняет локальный
черновик-дайджест в drafts/radar_digest_YYYY-MM-DD.md.

Скрипт НИЧЕГО не публикует автоматически — он экономит время на мониторинг,
а отбор и авторский вердикт всегда остаются за человеком.

Запуск:
    python scripts/radar_collector.py
"""

from __future__ import annotations

import datetime as dt
import pathlib
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from dataclasses import dataclass

FEEDS = [
    ("arXiv Robotics (cs.RO)", "robotics", "https://rss.arxiv.org/rss/cs.RO"),
    ("arXiv Computer Vision (cs.CV)", "cv-ml", "https://rss.arxiv.org/rss/cs.CV"),
    ("Hugging Face Blog", "ai-tools", "https://huggingface.co/blog/feed.xml"),
    ("Open Robotics / ROS Discourse", "robotics", "https://discourse.ros.org/latest.rss"),
    ("Simon Willison (AI Tools & Engineering)", "ai-tools", "https://simonwillison.net/atom/everything/"),
]

KEYWORDS = [
    "humanoid", "locomotion", "vla", "sim-to-real", "ros 2", "ros2", "robocup",
    "yolo", "onnx", "tensorrt", "edge", "quantization", "distillation", "detector",
    "agent", "coding", "workflow", "benchmark", "eval", "cost", "pricing",
    "inference", "latency", "economics", "roi", "local llm", "vlm",
]

MAX_PER_FEED = 6
TIMEOUT_SEC = 12


@dataclass
class Signal:
    source: str
    category: str
    title: str
    link: str
    summary: str
    score: int


def strip_html(text: str) -> str:
    clean = re.sub(r"<[^>]+>", " ", text or "")
    clean = re.sub(r"\s+", " ", clean).strip()
    return clean[:280] + ("..." if len(clean) > 280 else "")


def score_item(title: str, summary: str) -> int:
    haystack = f"{title} {summary}".lower()
    return sum(1 for kw in KEYWORDS if kw in haystack)


def fetch_feed(name: str, category: str, url: str) -> list[Signal]:
    req = urllib.request.Request(url, headers={"User-Agent": "CosmosX-Radar-Collector/2.0"})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SEC) as resp:
            raw = resp.read()
    except (urllib.error.URLError, TimeoutError) as exc:
        print(f"[warn] {name}: не удалось загрузить ({exc})")
        return []

    try:
        root = ET.fromstring(raw)
    except ET.ParseError as exc:
        print(f"[warn] {name}: ошибка разбора XML ({exc})")
        return []

    signals: list[Signal] = []

    # RSS 2.0
    for item in root.findall(".//item"):
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        desc = strip_html(item.findtext("description") or "")
        if title and link:
            signals.append(Signal(name, category, title, link, desc, score_item(title, desc)))

    # Atom
    ns = {"atom": "http://www.w3.org/2005/Atom"}
    for entry in root.findall(".//atom:entry", ns):
        title = (entry.findtext("atom:title", default="", namespaces=ns) or "").strip()
        link_el = entry.find("atom:link", ns)
        link = (link_el.attrib.get("href", "") if link_el is not None else "").strip()
        desc = strip_html(
            entry.findtext("atom:summary", default="", namespaces=ns)
            or entry.findtext("atom:content", default="", namespaces=ns)
        )
        if title and link:
            signals.append(Signal(name, category, title, link, desc, score_item(title, desc)))

    signals.sort(key=lambda s: s.score, reverse=True)
    return signals[:MAX_PER_FEED]


def main() -> None:
    today = dt.date.today().isoformat()
    out_dir = pathlib.Path(__file__).resolve().parent.parent / "drafts"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_file = out_dir / f"radar_digest_{today}.md"

    all_signals: list[Signal] = []
    for name, category, url in FEEDS:
        print(f"[fetch] {name} ...")
        all_signals.extend(fetch_feed(name, category, url))

    lines = [
        f"# CosmosX Radar Digest — {today}",
        "",
        "Автоматически собранные кандидаты. Выбери 1–2 действительно важных сигнала,",
        "проверь первоисточник и напиши короткий авторский разбор в `src/content/radar/`.",
        "",
    ]

    if not all_signals:
        lines.append("_Сигналы не загружены (проверьте доступ в интернет)._")
    else:
        for idx, sig in enumerate(all_signals, 1):
            lines.extend([
                f"## {idx}. [{sig.title}]({sig.link})",
                f"- **Источник:** {sig.source} · **Категория:** `{sig.category}` · **Совпадений по ключам:** {sig.score}",
                f"- **Кратко:** {sig.summary or '—'}",
                "",
            ])

    out_file.write_text("\n".join(lines), encoding="utf-8")
    print(f"[done] Сохранено {len(all_signals)} кандидатов -> {out_file}")


if __name__ == "__main__":
    main()
