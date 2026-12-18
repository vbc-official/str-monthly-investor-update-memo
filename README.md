# Writing Candid Monthly Investor Updates That Unlock Help (Viết báo cáo cập nhật nhà đầu tư hàng tháng thẳng thắn, nhận hỗ trợ hiệu quả)

> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-monthly-investor-update-memo` | **License:** MIT

- **EN:** Produces concise, high-signal monthly investor update memos combining a standardized KPI scorecard, candid red/yellow/green commentary, and specific asks that mobilize investor networks.
- **VI:** **Viết báo cáo cập nhật nhà đầu tư hàng tháng thẳng thắn, nhận hỗ trợ hiệu quả** - Soạn thảo bản tin nhà đầu tư hàng tháng súc tích kết hợp bảng chỉ số KPI chuẩn, đánh giá trung thực theo trạng thái xanh/vàng/đỏ và các đề nghị cụ thể để huy động mạng lưới hỗ trợ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing Candid Monthly Investor Updates That Unlock Help** (**Viết báo cáo cập nhật nhà đầu tư hàng tháng thẳng thắn, nhận hỗ trợ hiệu quả**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Establishing a disciplined monthly communication cadence with angel, Seed, or Series A investors.
- Re-engaging quiet investors ahead of a bridge round, Series A, or key executive hire.
- Communicating a tough miss, pivot, or cash crunch transparently to preserve trust.

**Sample Prompts (EN / VI):**
- *"Use `str-monthly-investor-update-memo` to execute Writing Candid Monthly Investor Updates That Unlock Help for my current project."*
- *"Áp dụng skill `str-monthly-investor-update-memo` (Viết báo cáo cập nhật nhà đầu tư hàng tháng thẳng thắn, nhận hỗ trợ hiệu quả) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing Candid Monthly Investor Updates That Unlock Help."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Send updates on a predictable schedule (e.g., by the 5th business day of each month) in both good and bad months.
- Lead with a 30-second scannable TL;DR and a consistent KPI table so busy investors spot trends immediately.
- Make asks ultra-specific ('Intro to VP Eng candidates from X' or 'Intro to Head of Ops at Y') rather than vague.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Monthly KPI Snapshot** | MRR/ARR, MoM growth %, cash balance, net burn, runway months, and key North Star metric. |
| **Top 3 Wins & Lowlights** | Major product, customer, or hiring milestones achieved and honest misses/blockers. |
| **Strategic Focus Next 30 Days** | Top 2-3 company priorities for the upcoming month. |
| **Specific Investor Asks** | Named target customer intros, hiring referrals, or domain advice needed. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Monthly KPI Snapshot": "<MRR/ARR, MoM growth %, cash balance, net burn, r>",
  "Top 3 Wins & Lowlights": "<Major product, customer, or hiring milestones ac>",
  "Strategic Focus Next 30 Days": "<Top 2-3 company priorities for the upcoming mont>",
  "Specific Investor Asks": "<Named target customer intros, hiring referrals, >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Assemble Standardized KPI Table
  - Format a compact 5-7 row table showing Current Month, Prior Month, MoM Change, and Cash/Runway.
  - Include a 1-line status indicator (Green/Yellow/Red) reflecting overall plan health.

### Step 2: Write the 3-Bullet Executive TL;DR
  - Summarize the single biggest win, the single biggest challenge, and the primary focus for next month.
  - Keep the TL;DR under 60 words so mobile readers grasp the whole picture immediately.

### Step 3: Draft Candid Highlights and Lowlights
  - Detail 2-3 concrete wins with metrics (e.g., 'Closed $45k ACV logo X; NRR reached 112%').
  - Explain 1-2 misses or risks plainly alongside the root cause and corrective action already underway.

### Step 4: Craft Actionable, Forwardable Asks
  - Write 2-3 specific asks with a short forwardable blurb or exact target company/role names.
  - Thank investors who helped on last month's asks to reinforce responsiveness.

### Step 5: Proofread for Tone and Consistency
  - Verify all numbers match the financial tracker and prior month's ending balances.
  - Keep total reading time under 3 minutes (300-450 words).

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Runway Months = Unrestricted Cash Balance / Trailing 3-Month Average Net Burn.
- Target Length: 300-450 words total; KPI table scannable in < 15 seconds.
- Send Cadence: Monthly while runway < 18 months or pre-Series A; minimum quarterly post-Series B.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Going silent for 4-6 months when metrics dip, destroying investor confidence right before you need help.
- [!] Burying bad news or runway compression in vague prose at the bottom of a 1,500-word essay.
- [!] Writing generic asks like 'Let us know if you know anyone hiring' that investors cannot act on.

### Verification Checklist
- [ ] Scannable 3-bullet TL;DR and Green/Yellow/Red status header
- [ ] Consistent MoM KPI & Runway scorecard table
- [ ] Candid Highlights, Lowlights, and Corrective Actions section
- [ ] 2-3 specific, forwardable investor asks

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/str-monthly-investor-update-memo.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\str-monthly-investor-update-memo` (Windows) or `~/.gemini/config/plugins/str-monthly-investor-update-memo` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/str-monthly-investor-update-memo/` into `.agents/skills/str-monthly-investor-update-memo` or `.claude/skills/str-monthly-investor-update-memo`.

### Repository Layout / Cấu trúc tệp
```text
str-monthly-investor-update-memo/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/str-monthly-investor-update-memo/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
