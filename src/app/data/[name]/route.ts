/**
 * Machine-readable export of the snapshot data layer, for researchers.
 * Same typed records the pages render — nothing is reformatted by hand.
 */
import * as government from "@/data/government";
import * as election from "@/data/election";
import * as finances from "@/data/finances";
import * as plans from "@/data/plans";
import * as performance from "@/data/performance";
import * as calendar from "@/data/calendar";
import * as involve from "@/data/involve";
import * as timeline from "@/data/timeline";
import * as demographics from "@/data/demographics";
import * as economy from "@/data/economy";
import * as accountability from "@/data/accountability";
import * as outcomes from "@/data/outcomes";
import * as people from "@/data/people";
import * as moneyPolitics from "@/data/money-politics";
import * as benchmarks from "@/data/benchmarks";
import { AS_OF } from "@/data/government";
import { CONTRACTS } from "@/lib/temporal";

const DATASETS: Record<string, unknown> = {
  government,
  election,
  finances,
  plans,
  performance,
  calendar,
  involve,
  timeline,
  demographics,
  economy,
  accountability,
  outcomes,
  people,
  "money-politics": moneyPolitics,
  benchmarks,
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(DATASETS).map((name) => ({ name }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  // Object.hasOwn: a bare lookup would resolve "constructor"/"__proto__".
  const data = Object.hasOwn(DATASETS, name) ? DATASETS[name] : undefined;
  if (data === undefined) {
    return Response.json({ error: "unknown dataset" }, { status: 404 });
  }
  return Response.json(
    {
      dataset: name,
      asOf: AS_OF,
      temporal: CONTRACTS[name] ?? null,
      license: "Compiled from cited public sources; see each item's src URL.",
      project: "Burbank Civic Dashboard (independent, unofficial)",
      data,
    },
    { headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
