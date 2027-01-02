import { describe, expect, it } from "vitest";
import {
  acceptOrphans,
  addClip,
  applyPulled,
  autoName,
  clipId,
  currentSession,
  declineOrphans,
  deleteSession,
  editCurrent,
  emptyStore,
  isPending,
  markPushed,
  mergeClips,
  mergeRemote,
  offerable,
  sanitizeClipping,
  parseStore,
  planSync,
  replacePlaceholder,
  resumeTarget,
  setAuth,
  startSession,
  visibleSessions,
  type Clipping,
  type RemoteSession,
} from "./sessions";

const T0 = new Date("2026-12-05T18:00:00Z"); // Dec 5 in Burbank
const later = (min: number) => new Date(T0.getTime() + min * 60_000);
const clip = (title: string, extra: Partial<Clipping> = {}) => ({ title, href: `/numbers#${title}`, ...extra });

describe("naming", () => {
  it("names unnamed sessions for the day, suffixing repeats", () => {
    expect(autoName([], T0)).toBe("Dec 5, 2026");
    expect(autoName(["Dec 5, 2026"], T0)).toBe("Dec 5, 2026 (2)");
    expect(autoName(["Dec 5, 2026", "Dec 5, 2026 (2)"], T0)).toBe("Dec 5, 2026 (3)");
  });

  it("a new session the same day gets the (2) name and becomes current", () => {
    const s = startSession(emptyStore(T0), [], T0);
    expect(currentSession(s).name).toBe("Dec 5, 2026 (2)");
    expect(s.sessions).toHaveLength(2);
  });
});

describe("storage", () => {
  it("migrates v1 clippings into one orphan session (legacy offer)", () => {
    const v1 = JSON.stringify({
      session: "Dec 1, 2026",
      items: [{ id: "a", title: "A", href: "javascript:alert(1)", clippedAt: "2026-12-01T00:00:00.000Z" }],
    });
    const s = parseStore(v1, T0);
    const cur = currentSession(s);
    expect(cur.name).toBe("Dec 1, 2026");
    expect(cur.owner).toBeUndefined();
    expect(cur.items[0].href).toBe("/"); // sanitized
    expect(cur.startedAt).toBe("2026-12-01T00:00:00.000Z");
  });

  it("round-trips v2 and survives garbage", () => {
    const s = addClip(emptyStore(T0), clip("A"), T0).store;
    expect(parseStore(JSON.stringify(s), T0)).toEqual(s);
    expect(currentSession(parseStore("{not json", T0)).items).toEqual([]);
  });
});

describe("clipping", () => {
  it("adds to the current session, refuses duplicates, and marks it pending", () => {
    let s = emptyStore(T0);
    const r1 = addClip(s, clip("A"), T0);
    s = r1.store;
    expect(r1.result).toBe("added");
    expect(addClip(s, clip("A"), T0).result).toBe("exists");
    expect(isPending(currentSession(s))).toBe(true);
  });

  it("caps a session at 200", () => {
    let s = emptyStore(T0);
    for (let i = 0; i < 200; i++) s = addClip(s, clip(`c${i}`), T0).store;
    expect(addClip(s, clip("one more"), T0).result).toBe("full");
  });
});

describe("auth transitions", () => {
  it("signing in drops an empty orphan and starts an owned session", () => {
    const s = setAuth(emptyStore(T0), "u1", T0);
    expect(s.uid).toBe("u1");
    expect(s.sessions.every((x) => x.owner === "u1")).toBe(true);
    expect(currentSession(s).owner).toBe("u1");
  });

  it("signing out hides the account's sessions and clips continue in an orphan that remembers the account", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("mine"), T0).store;
    s = setAuth(s, null, later(1));
    expect(visibleSessions(s).some((x) => x.owner === "u1")).toBe(false);
    s = addClip(s, clip("while out"), later(2)).store;
    expect(currentSession(s).owner).toBeUndefined();
    expect(currentSession(s).lastOwner).toBe("u1");
  });

  it("offers signed-out clips back only to the account that was here", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = setAuth(s, null, later(1));
    s = addClip(s, clip("while out"), later(2)).store;
    expect(offerable(setAuth(s, "u2", later(3)))).toHaveLength(0);
    const back = setAuth(s, "u1", later(3));
    expect(offerable(back)).toHaveLength(1);
    const merged = acceptOrphans(back, later(4));
    expect(offerable(merged)).toHaveLength(0);
    expect(currentSession(merged).items.map((c) => c.title)).toEqual(["while out"]);
    expect(currentSession(merged).owner).toBe("u1");
  });

  it("declining keeps the clips on the device and stops offering", () => {
    let s = addClip(emptyStore(T0), clip("legacy"), T0).store;
    s = setAuth(s, "u1", later(1));
    expect(offerable(s)).toHaveLength(1);
    s = declineOrphans(s);
    expect(offerable(s)).toHaveLength(0);
    expect(s.sessions.some((x) => x.items.some((c) => c.title === "legacy"))).toBe(true);
  });
});

describe("shared device", () => {
  it("B's signed-out clips never land in A's orphan or get offered to A", () => {
    let s = setAuth(emptyStore(T0), "A", T0);
    s = setAuth(s, null, later(1)); // A leaves: orphan with lastOwner A
    s = setAuth(s, "B", later(2));
    s = setAuth(s, null, later(3)); // B leaves
    s = addClip(s, clip("B's clip"), later(4)).store;
    expect(currentSession(s).lastOwner).toBe("B");
    expect(offerable(setAuth(s, "A", later(5)))).toHaveLength(0);
    expect(offerable(setAuth(s, "B", later(5)))).toHaveLength(1);
  });

  it("signed out, another account's orphans are not listed", () => {
    let s = setAuth(emptyStore(T0), "A", T0);
    s = setAuth(s, null, later(1));
    s = addClip(s, clip("A's"), later(2)).store;
    s = setAuth(s, "B", later(3));
    s = setAuth(s, null, later(4));
    expect(visibleSessions(s).some((x) => x.items.length > 0)).toBe(false);
  });

  it("a deletion queued by A is tagged with A", () => {
    let s = setAuth(emptyStore(T0), "A", T0);
    s = addClip(s, clip("x"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "A", snap, "rA", snap.touchedAt);
    s = deleteSession(s, snap.key, later(2));
    expect(s.tombstones).toEqual([{ uid: "A", id: "rA" }]);
  });

  it("rejects backslash paths that browsers treat as another site", () => {
    expect(sanitizeClipping({ id: "x", title: "x", href: "/\\evil.com", clippedAt: "" }).href).toBe("/");
    expect(sanitizeClipping({ id: "x", title: "x", href: "//evil.com", clippedAt: "" }).href).toBe("/");
    expect(sanitizeClipping({ id: "x", title: "x", href: "/numbers#a", clippedAt: "" }).href).toBe("/numbers#a");
  });
});

describe("merge rules", () => {
  const base: Clipping = { id: "x", title: "X", href: "/x", clippedAt: "2026-12-05T10:00:00.000Z" };

  it("collapses an exact duplicate, keeping the earlier clipped-at", () => {
    const r = mergeClips([base], [{ ...base, clippedAt: "2026-12-04T10:00:00.000Z" }]);
    expect(r.items).toHaveLength(1);
    expect(r.items[0].clippedAt).toBe("2026-12-04T10:00:00.000Z");
  });

  it("never drops a row with a note", () => {
    const withNote = { ...base, note: "mine" };
    expect(mergeClips([base], [withNote]).items[0].note).toBe("mine");
    const r = mergeClips([{ ...base, note: "first" }], [{ ...base, note: "second" }]);
    expect(r.items.map((c) => c.note)).toEqual(["first", "second"]);
    expect(new Set(r.items.map((c) => c.id)).size).toBe(2);
  });

  it("merging the same noted clip twice doesn't duplicate it", () => {
    const once = mergeClips([{ ...base, note: "first" }], [{ ...base, note: "second" }]).items;
    expect(mergeClips(once, [{ ...base, note: "second" }]).items).toHaveLength(2);
  });

  it("Add puts signed-out clips in a new session when the current one can't hold them", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    for (let i = 0; i < 200; i++) s = addClip(s, clip(`c${i}`), T0).store;
    s = setAuth(s, null, later(1));
    s = addClip(s, clip("out"), later(2)).store;
    s = acceptOrphans(setAuth(s, "u1", later(3)), later(4));
    expect(offerable(s)).toHaveLength(0);
    expect(currentSession(s).items.map((c) => c.title)).toEqual(["out"]);
  });

  it("appends in arrival order and returns what doesn't fit", () => {
    const full = Array.from({ length: 199 }, (_, i) => ({ ...base, id: `t${i}` }));
    const r = mergeClips(full, [{ ...base, id: "a" }, { ...base, id: "b" }]);
    expect(r.items.at(-1)?.id).toBe("a");
    expect(r.left.map((c) => c.id)).toEqual(["b"]);
  });
});

describe("sync planning", () => {
  const remote = (id: string, updated: Date, name = "R"): RemoteSession => ({
    id,
    name,
    created_at: T0.toISOString(),
    updated_at: updated.toISOString(),
    count: 1,
  });

  it("pushes a pending owned session with clips, then goes quiet", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const plan = planSync(s, []);
    expect(plan.push).toHaveLength(1);
    s = markPushed(s, "u1", plan.push[0], "r1", plan.push[0].touchedAt);
    expect(planSync(s, [remote("r1", later(1))]).push).toHaveLength(0);
  });

  it("a change made during a push stays pending", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = editCurrent(s, (items) => items.map((c) => ({ ...c, note: "typed meanwhile" })), later(1));
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    expect(isPending(currentSession(s))).toBe(true);
  });

  it("does not push an empty session that was never synced", () => {
    const s = setAuth(emptyStore(T0), "u1", T0);
    expect(planSync(s, []).push).toHaveLength(0);
  });

  it("pulls when another device wrote later and nothing is pending here", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    expect(planSync(s, [remote("r1", later(10))]).pull.map((r) => r.id)).toEqual(["r1"]);
  });

  it("merges instead of replacing when both devices changed (offline clip survives)", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    s = addClip(s, clip("Z offline"), later(2)).store; // pending
    const p = planSync(s, [remote("r1", later(10))]); // phone wrote later
    expect(p.pull).toHaveLength(0);
    expect(p.merge.map((r) => r.id)).toEqual(["r1"]);
    const phone = [
      { id: clipId("/numbers#A", "A"), title: "A", href: "/numbers#A", clippedAt: later(1).toISOString() },
      { id: "phone-Y", title: "Y", href: "/y", clippedAt: later(9).toISOString() },
    ];
    s = mergeRemote(s, currentSession(s).key, p.merge[0], phone, later(11));
    expect(currentSession(s).items.map((c) => c.title)).toEqual(["A", "Z offline", "Y"]);
    const after = planSync(s, [remote("r1", later(10))]);
    expect(after.merge).toHaveLength(0);
    expect(after.push).toHaveLength(1);
  });

  it("a merge does not resurrect a clip removed here", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    s = editCurrent(s, () => [], later(2));
    const id = clipId("/numbers#A", "A");
    expect(currentSession(s).removed).toEqual([id]);
    s = mergeRemote(s, currentSession(s).key, remote("r1", later(10)), [
      { id, title: "A", href: "/numbers#A", clippedAt: later(1).toISOString() },
    ], later(11));
    expect(currentSession(s).items).toEqual([]);
  });

  it("only removals pushed are cleared; a re-clip cancels a removal", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    s = editCurrent(s, () => [], later(2));
    s = addClip(s, clip("A"), later(3)).store;
    expect(currentSession(s).removed).toEqual([]);
  });

  it("ignores a push result for a session that is no longer this account's", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    const asB = markPushed(s, "u2", snap, "rB", snap.touchedAt);
    expect(currentSession(asB).remoteId).toBeUndefined();
  });

  it("queues deletion of a row created by a push for a session deleted mid-flight", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = deleteSession(s, snap.key, later(2));
    s = markPushed(s, "u1", snap, "r9", snap.touchedAt);
    expect(s.tombstones).toEqual([{ uid: "u1", id: "r9" }]);
  });

  it("follows a deletion from another device unless edited here since", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    expect(planSync(s, []).drop).toEqual([snap.key]);
    s = editCurrent(s, (i) => i, later(5));
    const p = planSync(s, []);
    expect(p.drop).toEqual([]);
    expect(p.push[0].remoteId).toBeUndefined();
  });

  it("queues account deletion for a synced session", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    const snap = planSync(s, []).push[0];
    s = markPushed(s, "u1", snap, "r1", snap.touchedAt);
    s = deleteSession(s, snap.key, later(2));
    expect(s.tombstones).toEqual([{ uid: "u1", id: "r1" }]);
    expect(currentSession(s).owner).toBe("u1");
  });
});

describe("resume, don't fork", () => {
  it("a fresh device resumes the account's most recent session", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    const list = [
      { id: "old", name: "Old", created_at: T0.toISOString(), updated_at: later(1).toISOString(), count: 2 },
      { id: "new", name: "Rent-cap research", created_at: T0.toISOString(), updated_at: later(9).toISOString(), count: 7 },
    ];
    const target = resumeTarget(s, list);
    expect(target?.id).toBe("new");
    s = replacePlaceholder(applyPulled(s, target!, [{ id: "k", title: "K", href: "/k", clippedAt: T0.toISOString() }]), "new");
    expect(currentSession(s).name).toBe("Rent-cap research");
    expect(s.sessions).toHaveLength(1);
    expect(isPending(currentSession(s))).toBe(false);
  });

  it("does not jump away from work already on this device", () => {
    let s = setAuth(emptyStore(T0), "u1", T0);
    s = addClip(s, clip("A"), later(1)).store;
    expect(resumeTarget(s, [{ id: "r", name: "R", created_at: "", updated_at: later(9).toISOString(), count: 1 }])).toBeNull();
  });
});
