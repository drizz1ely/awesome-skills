#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Regenerate the FigCraft command index from the locally installed CLI.

Usage:
    python scripts/refresh_command_index.py [--exe PATH] [--out-dir DIR]

Runs `figcraft-cli commands --json`, then writes:
    references/commands-index.md   (human/agent readable, grouped by namespace)
    references/commands.json       (raw catalog snapshot)

The catalog changes with every FigCraft release, so rerun this after upgrading
FigCraft instead of editing references/commands-index.md by hand.
"""
from __future__ import annotations

import argparse
import datetime
import json
import os
import shutil
import subprocess
import sys
from collections import defaultdict

WINDOWS_DEFAULT = r"C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe"
MAC_DEFAULT = "/Applications/FigCraft.app/Contents/MacOS/figcraft-cli"


def find_cli(explicit: str | None) -> str:
    candidates = [
        explicit,
        os.environ.get("FIGCRAFT_CLI"),
        shutil.which("figcraft-cli"),
        WINDOWS_DEFAULT if os.name == "nt" else None,
        MAC_DEFAULT if sys.platform == "darwin" else None,
    ]
    for c in candidates:
        if c and os.path.isfile(c):
            return c
    if explicit:
        sys.exit(f"error: figcraft-cli not found at {explicit}")
    sys.exit(
        "error: figcraft-cli not found. Pass --exe PATH or set FIGCRAFT_CLI.\n"
        f"        tried: {', '.join(c for c in candidates if c)}"
    )


def run_cli(exe: str, *args: str) -> str:
    proc = subprocess.run([exe, *args], capture_output=True)
    if proc.returncode != 0:
        err = proc.stderr.decode("utf-8", "replace").strip()
        sys.exit(f"error: {' '.join(args)} failed (exit {proc.returncode}): {err}")
    return proc.stdout.decode("utf-8")


def code_span(text: str) -> str:
    """Wrap text in a Markdown code span that survives embedded backticks."""
    longest = 0
    run = 0
    for ch in text:
        if ch == "`":
            run += 1
            longest = max(longest, run)
        else:
            run = 0
    fence = "`" * (longest + 1)
    pad = " " if text.startswith("`") or text.endswith("`") else ""
    return f"{fence}{pad}{text}{pad}{fence}"


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--exe", help="path to figcraft-cli (default: FIGCRAFT_CLI, PATH, standard install paths)")
    ap.add_argument("--out-dir", default=None, help="references directory (default: ../references next to this script)")
    args = ap.parse_args()

    exe = find_cli(args.exe)
    skill_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.abspath(args.out_dir or os.path.join(skill_root, "references"))
    os.makedirs(out_dir, exist_ok=True)

    version = run_cli(exe, "--version").strip()
    raw = run_cli(exe, "commands", "--json")
    try:
        catalog = json.loads(raw)
    except json.JSONDecodeError as e:
        sys.exit(f"error: commands --json did not return valid JSON: {e}")

    ids = [c["id"] for c in catalog]
    if len(ids) != len(set(ids)):
        dupes = sorted({i for i in ids if ids.count(i) > 1})
        print(f"warning: duplicate command ids in catalog: {dupes}", file=sys.stderr)

    by_ns: dict[str, list[dict]] = defaultdict(list)
    for c in catalog:
        by_ns[c["id"].split(".", 1)[0]].append(c)

    today = datetime.date.today().isoformat()
    lines: list[str] = []
    lines.append("# FigCraft commands index")
    lines.append("")
    lines.append("> Generated file — do not edit by hand.")
    lines.append(f"> Source: `{exe} commands --json`")
    lines.append(f"> CLI: `{version}` · {len(catalog)} commands · {len(by_ns)} namespaces · generated {today}")
    lines.append(">")
    lines.append("> Rerun `python scripts/refresh_command_index.py` after updating FigCraft.")
    lines.append("> For a single command, the live CLI is authoritative: `figcraft-cli commands --filter <id>`.")
    lines.append("")
    lines.append("## Namespace summary")
    lines.append("")
    lines.append("| Namespace | Count | Command ids |")
    lines.append("| --- | ---: | --- |")
    for ns in sorted(by_ns, key=lambda k: (-len(by_ns[k]), k)):
        names = ", ".join(code_span(c["id"]) for c in by_ns[ns])
        lines.append(f"| {ns} | {len(by_ns[ns])} | {names} |")
    lines.append("")
    lines.append("## Commands by namespace")
    lines.append("")
    for ns in sorted(by_ns, key=lambda k: (-len(by_ns[k]), k)):
        lines.append(f"### {ns} ({len(by_ns[ns])})")
        lines.append("")
        for c in sorted(by_ns[ns], key=lambda x: x["id"]):
            label = (c.get("label") or "").strip()
            lines.append(f"- {code_span(c['id'])} — {label}")
            params = (c.get("params") or "").strip()
            if params:
                lines.append(f"  - params: {code_span(params)}")
            extra = []
            if c.get("shortcut"):
                extra.append(f"shortcut {c['shortcut']}")
            if c.get("undoable") is False:
                extra.append("not undoable")
            if c.get("menu"):
                extra.append(f"menu {c['menu']}")
            if extra:
                lines.append(f"  - {', '.join(extra)}")
        lines.append("")
    index_path = os.path.join(out_dir, "commands-index.md")
    with open(index_path, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines).rstrip() + "\n")
    json_path = os.path.join(out_dir, "commands.json")
    with open(json_path, "w", encoding="utf-8", newline="\n") as f:
        json.dump({"version": version, "generated": today, "count": len(catalog), "commands": catalog}, f,
                  ensure_ascii=False, indent=1)
        f.write("\n")

    print(f"wrote {index_path} ({os.path.getsize(index_path)} bytes)")
    print(f"wrote {json_path} ({os.path.getsize(json_path)} bytes)")
    print(f"{version}: {len(catalog)} commands in {len(by_ns)} namespaces")


if __name__ == "__main__":
    main()
