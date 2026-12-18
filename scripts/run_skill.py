#!/usr/bin/env python3
"""Python runner and input validator for str-monthly-investor-update-memo."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "386",
  "slug": "str-monthly-investor-update-memo",
  "title": "Writing Candid Monthly Investor Updates That Unlock Help",
  "description": "Produces concise, high-signal monthly investor update memos combining a standardized KPI scorecard, candid red/yellow/green commentary, and specific asks that mobilize investor networks.",
  "category": "Startup, SaaS & Business Finance",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Monthly KPI Snapshot",
      "detail": "MRR/ARR, MoM growth %, cash balance, net burn, runway months, and key North Star metric."
    },
    {
      "field": "Top 3 Wins & Lowlights",
      "detail": "Major product, customer, or hiring milestones achieved and honest misses/blockers."
    },
    {
      "field": "Strategic Focus Next 30 Days",
      "detail": "Top 2-3 company priorities for the upcoming month."
    },
    {
      "field": "Specific Investor Asks",
      "detail": "Named target customer intros, hiring referrals, or domain advice needed."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Assemble Standardized KPI Table",
      "actions": [
        "Format a compact 5-7 row table showing Current Month, Prior Month, MoM Change, and Cash/Runway.",
        "Include a 1-line status indicator (Green/Yellow/Red) reflecting overall plan health."
      ]
    },
    {
      "stepTitle": "Write the 3-Bullet Executive TL;DR",
      "actions": [
        "Summarize the single biggest win, the single biggest challenge, and the primary focus for next month.",
        "Keep the TL;DR under 60 words so mobile readers grasp the whole picture immediately."
      ]
    },
    {
      "stepTitle": "Draft Candid Highlights and Lowlights",
      "actions": [
        "Detail 2-3 concrete wins with metrics (e.g., 'Closed $45k ACV logo X; NRR reached 112%').",
        "Explain 1-2 misses or risks plainly alongside the root cause and corrective action already underway."
      ]
    },
    {
      "stepTitle": "Craft Actionable, Forwardable Asks",
      "actions": [
        "Write 2-3 specific asks with a short forwardable blurb or exact target company/role names.",
        "Thank investors who helped on last month's asks to reinforce responsiveness."
      ]
    },
    {
      "stepTitle": "Proofread for Tone and Consistency",
      "actions": [
        "Verify all numbers match the financial tracker and prior month's ending balances.",
        "Keep total reading time under 3 minutes (300-450 words)."
      ]
    }
  ],
  "rules": [
    "Runway Months = Unrestricted Cash Balance / Trailing 3-Month Average Net Burn.",
    "Target Length: 300-450 words total; KPI table scannable in < 15 seconds.",
    "Send Cadence: Monthly while runway < 18 months or pre-Series A; minimum quarterly post-Series B."
  ],
  "pitfalls": [
    "Going silent for 4-6 months when metrics dip, destroying investor confidence right before you need help.",
    "Burying bad news or runway compression in vague prose at the bottom of a 1,500-word essay.",
    "Writing generic asks like 'Let us know if you know anyone hiring' that investors cannot act on."
  ],
  "checklist": [
    "Scannable 3-bullet TL;DR and Green/Yellow/Red status header",
    "Consistent MoM KPI & Runway scorecard table",
    "Candid Highlights, Lowlights, and Corrective Actions section",
    "2-3 specific, forwardable investor asks"
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
