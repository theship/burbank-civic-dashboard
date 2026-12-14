# How This Site Updates Itself

This document explains the whole pipeline: where the data lives, what
updates automatically and how often, what waits for human review, what
never changes without a documented reason, and how a change travels from
a source on the public record to the page you are reading. It exists
because this site is an experiment in using AI for social good, and an
experiment you cannot inspect is not one you should trust.

## Where the data lives

The site has three stores, and knowing which one a fact lives in tells
you how fresh it is and who last touched it.

1. **Live feeds** are never stored at all. Meetings (the city's Granicus
   calendar), local news (myBurbank's feed), BWP outages, weather, and
   election-night counts are fetched from their sources with a cache of
   fifteen to thirty minutes. What you see is at most about half an hour
   old, and no person or agent edits it on the way through.
2. **Curated records** are typed data files in the repository: the
   people and organizations on Who's Who, the timeline, the civic
   calendar, the get-involved guide. Every entry carries its citation.
   These change only when a research run edits the repository, so every
   change is attributable, diffable, and reversible.
3. **The research corpus** is the library of documents you are reading
   now. Each document ends with a dated Revisions section, links its own
   complete edit history on GitHub, and is summarized in the
   [changelog](changelog.md).

Reader accounts and clippings live separately, in a private database,
and no research data passes through it.

## The nightly run

Every evening a scheduled, automated research agent opens a session,
reads the day's public record, and updates the site in two tiers that
differ by how much judgment they require.

**Tier A, applied automatically**, is mechanical freshness: re-checking
the oldest citations on rotation (every entry gets re-verified roughly
quarterly), fixing dead links with a dated note, bumping each touched
dataset's dateline, and recording documented events — a vote taken, an
item docketed — on the timeline with sources fetched during the run.
Even this tier does not write to the published site directly: the
research agent opens a pull request, and a second, separate agent — a
gatekeeper whose only power is merging — checks that the changes stay
inside Tier A's narrow boundaries and that every automated test passed
before it merges. The agent that researches cannot publish, and the
agent that publishes cannot write.

**Tier B, proposed but never self-approved**, is anything that touches a
named person or group: a new entry, a changed description, anything that
could shift the site's balance. The run must pass its proposal through
two additional automated checks first — a judge that re-fetches and
verifies every claim against its cited source under the published
standard at /trust/who-gets-named, and an independent adversarial
reviewer that hunts the proposal for overclaims, privacy problems, and
one-sidedness without being told the author's conclusions. What survives
becomes a pull request: a reviewable bundle of changes with both
verdicts attached. A person — the site's owner — reads it, and only
their approval merges it. Once this project is deployed, merging is
publishing, and the owner is notified of every proposal the moment it
opens.

If any check fails, or any judgment call feels uncertain, the run
publishes nothing. A skipped night costs nothing; a bad change costs
trust.

## What never changes silently

- **Who's Who only grows by default.** Every name is registered in a
  manifest, and an automated test fails any change that would drop one.
  When the record shows someone died, left office, or a group dissolved,
  the entry is updated with a citation — history is corrected, not
  erased. Actually removing an entry (reserved for cases where naming it
  was wrong under the standard) requires a hand-written, dated record
  with a reason and a citation, and the nightly run is forbidden from
  doing it; it can only flag the case for a person.
- **The year, as one turning wheel** — the civic calendar's annual
  rhythm — reads the same from day to day. Its dates are re-verified
  once a year, by a person.
- **The standards themselves** (who gets named, this document, the data
  and method pages) are never edited by automated runs.

## The audit trail, end to end

Every layer of this pipeline is public. A claim on the site links its
source. The entry carrying it links its document's dated revisions. The
document links its own line-by-line history in the public repository.
The [changelog](changelog.md) summarizes every run, and substantial
research runs are tagged by date. If you find a claim this trail cannot
support, the standard itself says what we want you to do: tell us, via
the corrections path on the Trust page.
