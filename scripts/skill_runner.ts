import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
