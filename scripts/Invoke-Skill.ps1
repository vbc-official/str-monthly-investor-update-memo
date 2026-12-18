<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-monthly-investor-update-memo.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-monthly-investor-update-memo'
)

$ErrorActionPreference = 'Stop'
$SkillId = '386'
$SkillSlug = 'str-monthly-investor-update-memo'
$RepoUrl = 'https://github.com/vbc-official/str-monthly-investor-update-memo.git'

$RequiredInputs = @(
    @{ Field = 'Monthly KPI Snapshot'; Detail = 'MRR/ARR, MoM growth %, cash balance, net burn, runway months, and key North Star metric.' },
    @{ Field = 'Top 3 Wins & Lowlights'; Detail = 'Major product, customer, or hiring milestones achieved and honest misses/blockers.' },
    @{ Field = 'Strategic Focus Next 30 Days'; Detail = 'Top 2-3 company priorities for the upcoming month.' },
    @{ Field = 'Specific Investor Asks'; Detail = 'Named target customer intros, hiring referrals, or domain advice needed.' }
)
$Checklist = @(
    'Scannable 3-bullet TL;DR and Green/Yellow/Red status header',
    'Consistent MoM KPI & Runway scorecard table',
    'Candid Highlights, Lowlights, and Corrective Actions section',
    '2-3 specific, forwardable investor asks'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing Candid Monthly Investor Updates That Unlock Help'
            Category = 'Startup, SaaS & Business Finance'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
