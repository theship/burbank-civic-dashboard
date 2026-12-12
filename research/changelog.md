# Changelog

One dated entry per run that changed this site's research, newest first.
Per-document detail lives in each document's own Revisions section, and
the line-by-line record is the public repository's commit history. How
runs work — what updates automatically, what waits for human review, and
what never changes — is explained in [operations.md](operations.md).

## December 11, 2026 — the civic actors run

- Added 21 judged entries to Who's Who (19 organizations, 2 people): the
  organized voices on each side of housing, transit, and schools, and the
  service clubs and aid networks residents act through. Three candidates
  held for missing verification; three rejected. Full record in
  [civic-actors.md](civic-actors.md).
- Published the inclusion standard at /trust/who-gets-named and adopted
  the stricter quote rule: being quoted is not an act.
- Introduced research versioning: dated Revisions sections in every
  document, per-document history links, dataset datelines bumped by the
  run that touches them, and the `research-2026-12-11` tag.
- Stood up the nightly automated run (two tiers, judge and adversarial
  reviewer for anything touching a named person, changelog duty) and shook
  it down with three test runs; its citation sweep found two dead links,
  both repaired the same evening with re-verified sources (Alissandra
  Valdez's profile now cited to its archived copy; Shanna Warren's role
  cited to the club's own staff page). The sweep's results seed
  verification-log.json, which drives the run's re-verification rotation.
- Introduced the additive-roster guardrail: all 57 Who's Who names are
  registered in a manifest, and removing any entry now requires a dated,
  cited removal record. The year's civic calendar ("the turning wheel")
  is designated a stable layer that automated runs never edit.

## December 4, 2026 — initial public snapshot

- First public release of the research corpus: fifteen cited documents
  covering history, government, finances, plans and elections,
  performance, the civic ecosystem, community life, demographics,
  economic power, BUSD, outcomes and risk, the public record's texture,
  money in politics, benchmarks, and the live data-feed inventory.
