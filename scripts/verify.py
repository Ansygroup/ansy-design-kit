#!/usr/bin/env python3
"""Mechanical verification for the Ansy Design Kit.

Ports the AI Design Vault's verify gate to a static, framework-free kit:
only objectively decidable rules live here. Judgement calls (design fidelity,
token naming, is this the right primitive) stay with a human or a model.

Usage:  python3 scripts/verify.py [paths...]      (default: templates assets/css)
Exit:   0 = no FAILs, 1 = one or more FAILs. WARNs never fail the run.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAILS = 0
WARNS = 0
SKIPS = 0

ANIM_LIBS = re.compile(
    r"(gsap|anime\.js|framer-motion|@react-spring|motion\.dev|velocity|lottie|ScrollMagic)",
    re.I,
)


def report(level, rule, why, items=None):
    global FAILS, WARNS
    items = items or []
    if level == "FAIL":
        FAILS += 1
    else:
        WARNS += 1
    print(f"{level}  {rule}")
    print(f"      {why}")
    for i in items[:20]:
        print(f"      {i}")
    if len(items) > 20:
        print(f"      ... {len(items) - 20} more")
    print()


def skip(rule, why):
    global SKIPS
    SKIPS += 1
    print(f"SKIP  {rule} - {why}")


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def html_files(paths):
    out = []
    for p in paths:
        full = os.path.join(ROOT, p)
        if os.path.isdir(full):
            for dirpath, _, names in os.walk(full):
                for n in names:
                    if n.endswith(".html"):
                        out.append(os.path.join(dirpath, n))
        elif os.path.isfile(full):
            out.append(full)
    return out


def css_files(paths):
    out = []
    for p in paths:
        full = os.path.join(ROOT, p)
        if os.path.isdir(full):
            for dirpath, _, names in os.walk(full):
                for n in names:
                    if n.endswith(".css"):
                        out.append(os.path.join(dirpath, n))
    return out


def rel(path):
    return os.path.relpath(path, ROOT)


def main(argv):
    paths = argv or ["templates", "assets/css"]
    pages = html_files(paths)
    sheets = css_files(paths)
    print(f"Ansy Design Kit - static gate - {len(pages)} html, {len(sheets)} css\n")

    # 1. springs only: @keyframes are banned outright
    hits = []
    for f in pages + sheets:
        src = read(f)
        n = src.count("@keyframes")
        if n:
            hits.append(f"{rel(f)}: {n}")
    if hits:
        report("FAIL", "no @keyframes", "real motion is spring-based; keyframes cannot be interrupted", hits)
    else:
        print("PASS  no @keyframes\n")

    # 2. one animation library at most, and only ours
    hits = []
    for f in pages:
        for m in ANIM_LIBS.finditer(read(f)):
            hits.append(f"{rel(f)}: {m.group(0)}")
    if hits:
        report("FAIL", "no second animation library", "a binding already exists (assets/js/spring.js)", hits)
    else:
        print("PASS  no second animation library\n")

    # 3. tokens: no hex outside the token file
    hits = []
    for f in pages + sheets:
        if rel(f).endswith("assets/css/tokens.css"):
            continue
        src = read(f)
        for m in re.finditer(r"#[0-9a-fA-F]{6}\b", src):
            line = src[: m.start()].count("\n") + 1
            hits.append(f"{rel(f)}:{line}: {m.group(0)}")
    if hits:
        report("WARN", "tokens hold the literals", "hex belongs in tokens.css, not in templates", hits)
    else:
        print("PASS  no stray hex outside tokens.css\n")

    # 4. transitions must be token-backed (CSS exception, ADR-0013)
    hits = []
    for f in pages + sheets:
        src = read(f)
        for m in re.finditer(r"transition:[^;{}]*?\b\d+m?s\b[^;{}]*;", src):
            line = src[: m.start()].count("\n") + 1
            hits.append(f"{rel(f)}:{line}: {' '.join(m.group(0).split())[:70]}")
    if hits:
        report("WARN", "transition timing is token-backed", "raw ms in CSS; the vault exception needs token timing", hits)
    else:
        print("PASS  transitions are token-backed\n")

    # 5. motion wrappers must be semantic elements
    hits = []
    for f in pages:
        src = read(f)
        for m in re.finditer(r"<(div|span)([^>]*\bdata-(reveal|tilt|magnetic|ring|hang|spotlight)\b[^>]*)>", src):
            line = src[: m.start()].count("\n") + 1
            hits.append(f"{rel(f)}:{line}: <{m.group(1)} data-{m.group(3)}>")
    if hits:
        report("WARN", "semantic element on motion wrappers", "pass the real element (section, ul, figure), not a div", hits)
    else:
        print("PASS  motion wrappers are semantic\n")

    # 6. images: alt, width and height
    hits = []
    for f in pages:
        src = read(f)
        for m in re.finditer(r"<img\b[^>]*>", src):
            tag = m.group(0)
            line = src[: m.start()].count("\n") + 1
            missing = [a for a in ("alt=", "width=", "height=") if a not in tag]
            if missing:
                hits.append(f"{rel(f)}:{line}: missing {' '.join(missing)}")
    if hits:
        report("FAIL", "images carry alt, width, height", "prevents layout shift and empty alt text", hits)
    else:
        print("PASS  images carry alt, width, height\n")

    # 7. structured data must parse
    hits = []
    for f in pages:
        src = read(f)
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', src, re.S):
            line = src[: m.start()].count("\n") + 1
            try:
                json.loads(m.group(1))
            except Exception as exc:  # noqa: BLE001
                hits.append(f"{rel(f)}:{line}: {exc}")
    if hits:
        report("FAIL", "structured data parses", "invalid JSON-LD is worse than none", hits)
    else:
        print("PASS  structured data parses\n")

    # 8. page budget
    hits = []
    for f in pages:
        size = os.path.getsize(f)
        if size > 300 * 1024:
            hits.append(f"{rel(f)}: {round(size / 1024)}KB")
    if hits:
        report("FAIL", "page under 300KB", "mobile budget for a single-file page", hits)
    else:
        print("PASS  pages under 300KB\n")

    # 9. reduced motion must be honoured wherever motion exists
    hits = []
    for f in pages:
        src = read(f)
        if ("animation" in src or "transition" in src) and "prefers-reduced-motion" not in src:
            hits.append(f"{rel(f)}: no prefers-reduced-motion block")
    if hits:
        report("WARN", "reduced motion honoured", "motion must jump to the end state", hits)
    else:
        print("PASS  reduced motion honoured\n")

    # 10. client JS budget
    hits = []
    for f in pages:
        n = len(re.findall(r'<script src="[^"]+"', read(f)))
        if n > 2:
            hits.append(f"{rel(f)}: {n} external scripts")
    if hits:
        report("WARN", "least client JavaScript", "server-first; motion is one binding plus one layer", hits)
    else:
        print("PASS  client JavaScript budget\n")

    skip("tap targets", "runtime check: measure at 390 with a browser")
    skip("type ratio", "runtime check: measure at 390 and 1440")

    print(f"{FAILS} FAIL, {WARNS} WARN, {SKIPS} SKIP")
    return 1 if FAILS else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
