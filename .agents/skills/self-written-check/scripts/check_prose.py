#!/usr/bin/env python3
"""Audit portfolio prose for curation rules, AI-style tells, and optional Pangram detection."""

from __future__ import annotations

import argparse
import html
import json
import math
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request

PANGRAM_BASE = "https://text.external-api.pangram.com"

CURATION_PATTERNS = [
    (r"\benterprise\b", "customer segment ('enterprise')"),
    (r"\bgreenfield\b", "internal team/segment ('greenfield')"),
    (r"\bsmb\b", "customer segment ('SMB')"),
    (r"\bmid[- ]market\b", "customer segment ('mid-market')"),
    (r"\bpublic sector\b", "customer segment ('public sector')"),
    (r"\bstartup[s]?\b", "customer segment ('startup')"),
    (r"\bcontent security guardian\b|\bsecurity guardian\b", "internal program ('Security Guardian')"),
    (r"\bbedrock\b", "excluded product mention ('Bedrock')"),
]

AI_TELL_PATTERNS = [
    (r"\bdelve[sd]?\b|\bdelving\b", "cliche ('delve')"),
    (r"\btapestry\b", "cliche ('tapestry')"),
    (r"\blandscape\b", "cliche ('landscape')"),
    (r"\bfoster(s|ed|ing)?\b", "cliche ('foster')"),
    (r"\bspearhead(s|ed|ing)?\b", "cliche ('spearhead')"),
    (r"\bstreamlin(e|es|ed|ing)\b", "cliche ('streamline')"),
    (r"\bleverag(e|es|ed|ing)\b", "cliche ('leverage')"),
    (r"\bholistic\b", "cliche ('holistic')"),
    (r"\brobust\b", "cliche ('robust')"),
    (r"\bcutting[- ]edge\b", "cliche ('cutting-edge')"),
    (r"\bseamlessly\b", "cliche ('seamlessly')"),
    (r"\bempower(s|ed|ing)?\b", "cliche ('empower')"),
    (r"\belevat(e|es|ed|ing)\b", "cliche ('elevate')"),
    (r"\bunderscor(e|es|ed|ing)\b", "cliche ('underscore')"),
    (r"\btestament\b", "cliche ('testament')"),
    (r"\bbeacon\b", "cliche ('beacon')"),
    (r"\bgame[- ]changer\b", "cliche ('game-changer')"),
    (r"\bin today'?s\b", "filler opener ('in today's')"),
    (r"\bit'?s worth noting\b", "filler phrase ('it's worth noting')"),
    (r"\bfurthermore\b|\bmoreover\b", "formal transition ('furthermore/moreover')"),
    (r"\bnot just\b[^.\n]{1,80},\s*(?:it'?s|but)\b", "antithesis template ('not just X, it's/but Y')"),
    (r"\bmore than just\b", "antithesis template ('more than just')"),
]


def strip_frontmatter(text: str) -> str:
    if text.startswith("---\n"):
        end = text.find("\n---", 4)
        if end != -1:
            after = text.find("\n", end + 4)
            return text[after + 1 :] if after != -1 else ""
    return text


def extract_prose(path: pathlib.Path) -> str:
    raw = path.read_text(encoding="utf-8")
    suffix = path.suffix.lower()

    if suffix in (".md", ".mdx"):
        body = strip_frontmatter(raw)
        # Drop fenced code blocks and HTML comments
        body = re.sub(r"```.*?```", "", body, flags=re.DOTALL)
        body = re.sub(r"<!--.*?-->", "", body, flags=re.DOTALL)
        # Markdown links -> label text
        body = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", body)
        # Remove inline code backticks, bold/italic markers, heading prefixes, bullet prefixes
        body = re.sub(r"`([^`]*)`", r"\1", body)
        body = re.sub(r"^\s{0,3}#{1,6}\s+", "", body, flags=re.MULTILINE)
        body = re.sub(r"^\s*[-*+]\s+", "", body, flags=re.MULTILINE)
        body = re.sub(r"\*{1,2}([^*]+)\*{1,2}", r"\1", body)
        return clean_whitespace(body)

    if suffix == ".astro":
        body = strip_frontmatter(raw)
        blocks = re.findall(r"<(?:p|li|h[1-3])\b[^>]*>(.*?)</(?:p|li|h[1-3])>", body, flags=re.DOTALL | re.IGNORECASE)
        if not blocks:
            blocks = [re.sub(r"<[^>]+>", " ", body)]
        cleaned = []
        for blk in blocks:
            # Skip template expressions like {item}
            txt = re.sub(r"<[^>]+>", " ", blk)
            txt = re.sub(r"\{[^}]+\}", " ", txt)
            txt = html.unescape(txt)
            txt = re.sub(r"\s+", " ", txt).strip()
            if txt:
                cleaned.append(txt)
        return "\n\n".join(cleaned)

    if suffix in (".ts", ".js", ".tsx", ".jsx"):
        matches = re.findall(
            r'\b(?:bio|description|summary)\s*:\s*(?:"((?:\\.|[^"\\])*)"|\'((?:\\.|[^\'\\])*)\')',
            raw,
        )
        strings = [m[0] or m[1] for m in matches if (m[0] or m[1]).strip()]
        return "\n\n".join(strings)

    return clean_whitespace(raw)


def clean_whitespace(text: str) -> str:
    lines = [line.strip() for line in text.splitlines()]
    text = "\n".join(lines)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def scan_local(prose: str, raw_for_curation: str) -> tuple[list[str], list[str], int]:
    words = re.findall(r"\b\w+(?:'\w+)?\b", prose)
    word_count = len(words)

    curation_flags: list[str] = []
    for lineno, line in enumerate(raw_for_curation.splitlines(), start=1):
        # Ignore comments inside code files lightly
        for pattern, label in CURATION_PATTERNS:
            if re.search(pattern, line, flags=re.IGNORECASE):
                snippet = line.strip()[:100]
                curation_flags.append(f"L{lineno}: {label} -> {snippet}")

    ai_flags: list[str] = []
    for lineno, line in enumerate(prose.splitlines(), start=1):
        for pattern, label in AI_TELL_PATTERNS:
            if re.search(pattern, line, flags=re.IGNORECASE):
                snippet = line.strip()[:100]
                ai_flags.append(f"L{lineno}: {label} -> {snippet}")

    # Em-dash density check
    em_dashes = prose.count("—")
    if em_dashes > 0:
        threshold = max(1, math.ceil(word_count / 150))
        if em_dashes > threshold:
            ai_flags.append(
                f"Em-dash density: {em_dashes} em-dashes in {word_count} words (threshold <= {threshold})"
            )

    # Sentence rhythm uniformity check
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", prose) if len(s.split()) >= 4]
    if len(sentences) >= 6:
        lengths = [len(s.split()) for s in sentences]
        mean = sum(lengths) / len(lengths)
        variance = sum((n - mean) ** 2 for n in lengths) / len(lengths)
        stddev = math.sqrt(variance)
        if stddev < 3.5:
            ai_flags.append(
                f"Uniform sentence rhythm: stddev={stddev:.2f} words across {len(sentences)} sentences (mean={mean:.1f})"
            )

    return curation_flags, ai_flags, word_count


def pangram_request(method: str, url: str, api_key: str, payload: dict | None = None) -> dict:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"x-api-key": api_key}
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def check_pangram(prose: str, api_key: str, model: str) -> dict:
    created = pangram_request(
        "POST",
        f"{PANGRAM_BASE}/task",
        api_key,
        {"text": prose, "model": model, "public_dashboard_link": False},
    )
    task_id = created["task_id"]
    deadline = time.time() + 60
    while time.time() < deadline:
        result = pangram_request("GET", f"{PANGRAM_BASE}/task/{task_id}", api_key)
        stage = result.get("stage", "")
        if stage in ("STAGE_SUCCESS", "STAGE_FAILED"):
            return result
        time.sleep(1.0)
    raise TimeoutError(f"Pangram task {task_id} did not finish within 60s")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Check prose for curation rules, AI-style tells, and optional Pangram detection."
    )
    parser.add_argument("files", nargs="+", help="Files to inspect (.md, .astro, .ts, etc.)")
    parser.add_argument("--extract", action="store_true", help="Print cleaned prose for manual pangram.com paste")
    parser.add_argument("--pangram", action="store_true", help="Check extracted prose via Pangram REST API")
    parser.add_argument("--model", default="pangram-4", help="Pangram model selector (default: pangram-4)")
    parser.add_argument("--strict", action="store_true", help="Exit 1 if any local or Pangram flag is raised")
    args = parser.parse_args()

    api_key = os.environ.get("PANGRAM_API_KEY", "").strip()
    if args.pangram and not api_key:
        print(
            "PANGRAM_API_KEY is not set.\n"
            "Set PANGRAM_API_KEY in your environment for API checks, or run with --extract\n"
            "and paste the output into https://www.pangram.com/ (20 free checks/day).",
            file=sys.stderr,
        )
        return 2

    any_flagged = False

    for file_str in args.files:
        path = pathlib.Path(file_str)
        if not path.is_file():
            print(f"ERROR: file not found: {path}", file=sys.stderr)
            return 2

        prose = extract_prose(path)
        if args.extract:
            if len(args.files) > 1:
                print(f"===== {path} =====")
            print(prose)
            if len(args.files) > 1:
                print()
            continue

        raw_text = path.read_text(encoding="utf-8")
        curation_flags, ai_flags, word_count = scan_local(prose, raw_text)

        print(f"=== {path} ({word_count} words) ===")
        if word_count < 50:
            print("  note: under 50 words (Pangram 4 works best on 50+ words of connected prose)")

        if curation_flags:
            any_flagged = True
            print("  [CURATION FLAGS]")
            for flag in curation_flags:
                print(f"    - {flag}")
        else:
            print("  [CURATION] clean")

        if ai_flags:
            any_flagged = True
            print("  [AI-STYLE TELLS]")
            for flag in ai_flags:
                print(f"    - {flag}")
        else:
            print("  [AI-STYLE] clean")

        if args.pangram:
            if word_count < 50:
                print("  [PANGRAM] skipped (under 50 words)")
            else:
                try:
                    res = check_pangram(prose, api_key, args.model)
                except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError, KeyError) as exc:
                    print(f"  [PANGRAM] error: {exc}", file=sys.stderr)
                    return 2

                if res.get("stage") == "STAGE_FAILED":
                    any_flagged = True
                    print(f"  [PANGRAM] failed: {res.get('headline', 'unknown error')}")
                else:
                    verdict = res.get("prediction_short", "Unknown")
                    headline = res.get("headline", "")
                    fh = res.get("fraction_human", 0.0)
                    fa = res.get("fraction_ai_assisted", 0.0)
                    fai = res.get("fraction_ai", 0.0)
                    print(
                        f"  [PANGRAM] {verdict} ({headline}) | "
                        f"human={fh:.0%} ai_assisted={fa:.0%} ai={fai:.0%}"
                    )
                    flagged_windows = [
                        w for w in res.get("windows", []) if w.get("label") != "Human Written"
                    ]
                    if verdict != "Human" or flagged_windows:
                        any_flagged = True
                        for w in flagged_windows:
                            snippet = re.sub(r"\s+", " ", w.get("text", "")).strip()[:120]
                            print(
                                f"    - [{w.get('label')}, conf={w.get('confidence')}, "
                                f"assist={w.get('ai_assistance_score', 0):.2f}, "
                                f"humanized={w.get('is_humanized')}] {snippet!r}"
                            )
        print()

    if any_flagged and (args.strict or args.pangram):
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
