#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
