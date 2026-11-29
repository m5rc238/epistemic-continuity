#!/usr/bin/env python3
"""Deterministic Epistemic Continuity Ledger micro-harness.

Maintains `.epistemic/ledger.json` with explicit dimensions, evidential status,
premise->dependent links, and transitive blast-radius propagation on revision.
"""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path
import sys
from typing import Any

DIMENSIONS = ("factual", "conceptual", "inferential", "uncertainty", "contextual")
STATUSES = ("established", "inferred", "speculative", "contested", "suspended", "revised")
DEFAULT_LEDGER_PATH = Path(".epistemic/ledger.json")


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def load_ledger(path: Path) -> dict[str, Any]:
    if not path.exists():
        return {"version": 1, "claims": [], "revisions": []}
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def save_ledger(path: Path, data: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
        f.write("\n")


def next_id(claims: list[dict[str, Any]]) -> str:
    max_num = 0
    for c in claims:
        cid = str(c.get("id", ""))
        if cid.startswith("E-") and cid[2:].isdigit():
            max_num = max(max_num, int(cid[2:]))
    return f"E-{max_num + 1:02d}"


def get_claim(claims: list[dict[str, Any]], cid: str) -> dict[str, Any] | None:
    for c in claims:
        if c["id"] == cid:
            return c
    return None


def transitive_dependents(claims: list[dict[str, Any]], root_id: str) -> list[str]:
    visited: list[str] = []
    queue = [root_id]
    seen = {root_id}
    while queue:
        curr = queue.pop(0)
        for c in claims:
            if curr in c.get("premises", []) and c["id"] not in seen:
                seen.add(c["id"])
                visited.append(c["id"])
                queue.append(c["id"])
    return visited


def cmd_init(args: argparse.Namespace) -> int:
    path = Path(args.ledger)
    if path.exists() and not args.force:
        print(f"Ledger already exists at {path}")
        return 0
    save_ledger(path, {"version": 1, "created_at": utc_now(), "claims": [], "revisions": []})
    print(f"Initialized epistemic ledger at {path}")
    return 0


def cmd_add(args: argparse.Namespace) -> int:
    path = Path(args.ledger)
    data = load_ledger(path)
    claims = data["claims"]

    premises = [p.strip() for p in args.premises.split(",") if p.strip()] if args.premises else []
    for pid in premises:
        parent = get_claim(claims, pid)
        if parent is None:
            print(f"Error: Premise {pid} does not exist.", file=sys.stderr)
            return 1
        if parent["status"] == "revised":
            print(f"Error: Cannot derive from revised premise {pid}.", file=sys.stderr)
            return 1

    cid = args.id or next_id(claims)
    if get_claim(claims, cid) is not None:
        print(f"Error: Claim {cid} already exists.", file=sys.stderr)
        return 1

    entry = {
        "id": cid,
        "dimension": args.dimension,
        "status": args.status,
        "claim": args.claim.strip(),
        "why": args.why.strip(),
        "confidence": args.confidence,
        "premises": premises,
        "created_at": utc_now(),
    }
    claims.append(entry)
    save_ledger(path, data)
    print(f"Added {cid} [{entry['dimension']} · {entry['status']}]: {entry['claim']}")
    return 0


def cmd_retract(args: argparse.Namespace) -> int:
    path = Path(args.ledger)
    data = load_ledger(path)
    claims = data["claims"]

    target = get_claim(claims, args.id)
    if target is None:
        print(f"Error: Claim {args.id} not found.", file=sys.stderr)
        return 1

    dependents = transitive_dependents(claims, args.id)
    affected = [args.id, *dependents]

    for cid in affected:
        c = get_claim(claims, cid)
        if c and c["status"] != "revised":
            c["status"] = "revised"
            c["revised_at"] = utc_now()
            c["revision_reason"] = args.reason

    data["revisions"].append(
        {
            "timestamp": utc_now(),
            "root_id": args.id,
            "propagated_to": dependents,
            "reason": args.reason,
        }
    )
    save_ledger(path, data)
    print(f"Revised {args.id} ({args.reason}).")
    if dependents:
        print(f"Loud propagation invalidated {len(dependents)} dependent(s): {', '.join(dependents)}")
    else:
        print("No downstream dependents affected.")
    return 0


def cmd_status(args: argparse.Namespace) -> int:
    path = Path(args.ledger)
    data = load_ledger(path)
    claims = data["claims"]
    if not claims:
        print("Epistemic ledger is empty.")
        return 0

    active = [c for c in claims if c["status"] in ("established", "inferred")]
    speculative = [c for c in claims if c["status"] == "speculative"]
    revised = [c for c in claims if c["status"] == "revised"]

    print(f"=== Epistemic Ledger ({path}) ===")
    print(f"Active: {len(active)} | Speculative/Unverified: {len(speculative)} | Revised/Falsified: {len(revised)}\n")

    for c in claims:
        prem = f" (from {', '.join(c['premises'])})" if c.get("premises") else ""
        print(f"- {c['id']} [{c['dimension']} · {c['status']} · {c['confidence']}%]{prem}: {c['claim']}")
        print(f"  why: {c['why']}")
    return 0


def cmd_audit(args: argparse.Namespace) -> int:
    path = Path(args.ledger)
    data = load_ledger(path)
    claims = data["claims"]

    orphans: list[tuple[str, list[str]]] = []
    for c in claims:
        if c["status"] == "revised":
            continue
        bad_premises = [
            pid for pid in c.get("premises", [])
            if (p := get_claim(claims, pid)) is None or p["status"] == "revised"
        ]
        if bad_premises:
            orphans.append((c["id"], bad_premises))

    if orphans:
        print("AUDIT FAILED — Orphaned inferences detected:")
        for cid, bad in orphans:
            print(f"  - {cid} depends on revised/missing premise(s): {', '.join(bad)}")
        return 1

    print(f"AUDIT PASSED — {len(claims)} claim(s) checked, 0 orphaned inferences.")
    return 0


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="Epistemic Continuity Ledger micro-harness")
    p.add_argument("--ledger", default=str(DEFAULT_LEDGER_PATH), help="Path to ledger JSON")
    sub = p.add_subparsers(dest="command", required=True)

    p_init = sub.add_parser("init", help="Initialize an empty epistemic ledger")
    p_init.add_argument("--force", action="store_true", help="Overwrite existing ledger")
    p_init.set_defaults(func=cmd_init)

    p_add = sub.add_parser("add", help="Add a claim to the ledger")
    p_add.add_argument("--id", help="Optional explicit ID (e.g., E-01)")
    p_add.add_argument("--dimension", required=True, choices=DIMENSIONS)
    p_add.add_argument("--status", default="established", choices=STATUSES)
    p_add.add_argument("--claim", required=True)
    p_add.add_argument("--why", required=True, help="Provenance / justification")
    p_add.add_argument("--premises", default="", help="Comma-separated premise IDs")
    p_add.add_argument("--confidence", type=int, default=95)
    p_add.set_defaults(func=cmd_add)

    p_ret = sub.add_parser("retract", help="Revise a claim and propagate loudly to dependents")
    p_ret.add_argument("id", help="Claim ID to retract/revise")
    p_ret.add_argument("--reason", required=True, help="Accountable explanation for revision")
    p_ret.set_defaults(func=cmd_retract)

    p_stat = sub.add_parser("status", help="Show current epistemic ledger")
    p_stat.set_defaults(func=cmd_status)

    p_aud = sub.add_parser("audit", help="Check for orphaned inferences")
    p_aud.set_defaults(func=cmd_audit)

    return p


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
