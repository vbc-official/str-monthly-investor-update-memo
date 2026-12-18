#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="386"
SKILL_SLUG="str-monthly-investor-update-memo"
REPO_URL="https://github.com/vbc-official/str-monthly-investor-update-memo.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Monthly KPI Snapshot" "MRR/ARR, MoM growth %, cash balance, net burn, runway months, and key North Star metric."
  printf '  - %s: %s\n' "Top 3 Wins & Lowlights" "Major product, customer, or hiring milestones achieved and honest misses/blockers."
  printf '  - %s: %s\n' "Strategic Focus Next 30 Days" "Top 2-3 company priorities for the upcoming month."
  printf '  - %s: %s\n' "Specific Investor Asks" "Named target customer intros, hiring referrals, or domain advice needed."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Scannable 3-bullet TL;DR and Green/Yellow/Red status header"
  printf '%s\n' "2. [ ] Consistent MoM KPI & Runway scorecard table"
  printf '%s\n' "3. [ ] Candid Highlights, Lowlights, and Corrective Actions section"
  printf '%s\n' "4. [ ] 2-3 specific, forwardable investor asks"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
