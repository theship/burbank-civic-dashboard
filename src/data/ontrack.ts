/**
 * The scoreboard: is the city on track, by its own published targets first,
 * by general benchmarks where it publishes none (design/feature-spec.md 0.11).
 * "No published target" is a first-class verdict, not a blank — the absence
 * of a tracker is itself a finding (research/performance.md).
 */

export type Verdict = "on" | "off" | "behind" | "no-target";

export const VERDICT_META: Record<Verdict, { glyph: string; label: string }> = {
  on: { glyph: "◻", label: "on track" },
  off: { glyph: "◼", label: "off track" },
  behind: { glyph: "◔", label: "behind" },
  "no-target": { glyph: "◇", label: "no published target" },
};

export type ScoreRow = {
  metric: string;
  /** whose yardstick: the city's own, or a general benchmark */
  basis: "own target" | "benchmark";
  verdict: Verdict;
  /** the one-line evidence, numbers in place */
  evidence: string;
  src: string;
  /** anchor on the Desk or page with the full story */
  more?: string;
};

export const SCOREBOARD: ScoreRow[] = [
  {
    metric: "Balanced recurring budget",
    basis: "own target",
    verdict: "off",
    evidence:
      "The city's own rule is recurring revenues ≥ recurring spending; FY 26-27 adopted −$2.70M, projected 'through at least 2031.'",
    src: "https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final",
    more: "/#money",
  },
  {
    metric: "Reserves at policy level",
    basis: "own target",
    verdict: "on",
    evidence:
      "Unassigned General Fund balance $127.1M ≈ 54% of expenditures — far above the city's reserve policy; governmental bonded debt $0.",
    src: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
    more: "/#money",
  },
  {
    metric: "RHNA housing permits (2021–29)",
    basis: "own target",
    verdict: "behind",
    evidence:
      "1,806 of 8,772 units permitted (20.6%) with ~64% of the cycle elapsed; very-low-income at 10.8%.",
    src: "https://data.ca.gov/dataset/rhna-progress-report",
    more: "/#orbit",
  },
  {
    metric: "Pension funding",
    basis: "benchmark",
    verdict: "behind",
    evidence:
      "CalPERS UAL ~$439M, ~75–77% funded (the ~80% rule-of-thumb floor); ~$40.7M/yr payments ≈ 14% of the General Fund — plus $25M+ voluntary prepayments.",
    src: "https://burbank.granicus.com/MetaViewer.php?view_id=44&clip_id=10859&meta_id=444670",
    more: "/#money",
  },
  {
    metric: "Street condition (PCI)",
    basis: "benchmark",
    verdict: "behind",
    evidence:
      "Citywide PCI 73 ('good' band starts ~70) but alleys at 44 and a $51.7M deferred-maintenance backlog.",
    src: "https://www.burbankca.gov/documents/d/public-works/2025-pavement-management-program-update",
    more: "/numbers#performance",
  },
  {
    metric: "Crime vs state & nation",
    basis: "benchmark",
    verdict: "on",
    evidence:
      "2025 violent rate 341/100k — below California (435), near the US (330); property 2,455/100k runs above both, inflated by the daytime retail/jobs population.",
    src: "https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/violent-crime?from=01-2022&to=12-2025&type=counts",
    more: "/numbers#outcomes",
  },
  {
    metric: "Vision Zero (Safer Streets)",
    basis: "own target",
    verdict: "no-target",
    evidence:
      "The plan was adopted in 2025, but the city publishes no public progress tracker or annual casualty dashboard to score it against.",
    src: "https://www.burbankca.gov/web/community-development/safer-streets-burbank",
    more: "/numbers#performance",
  },
  {
    metric: "BWP grid hardening / 2040 clean energy",
    basis: "own target",
    verdict: "no-target",
    evidence:
      "'Harden the Grid' progress is self-reported with no independent tracker; ~44% of elevated-fire-threat miles still overhead per BWP's own page.",
    src: "https://www.burbankwaterandpower.com/harden-the-grid",
    more: "/numbers#outcomes",
  },
];

export const SCOREBOARD_NOTE =
  "Verdicts are this project's reading of each source as of the dateline — argue with the evidence, every row links it. ◇ means the government publishes no target to score against; that absence is the finding.";
