/**
 * The research-session model (design/research-sessions.md §1), as pure
 * functions over a plain object, so the rules are testable without a
 * browser or a network. React (src/components/clip.tsx) and the sync agent
 * (src/lib/session-sync.ts) are thin layers over this file.
 *
 * Rules carried here:
 * - there is always exactly one current session; clipping needs no ceremony;
 * - an unnamed session is named for the day it started ("Dec 5, 2026",
 *   then "Dec 5, 2026 (2)"); the system never writes words the user didn't;
 * - sessions belong to an account once signed in; clips made signed out
 *   are orphans, offered once (never silently merged, never discarded);
 * - merge keeps clipped-at datelines, appends in arrival order, collapses
 *   exact duplicates, and never drops or collapses a row with a note;
 * - 200 clippings per session, 50 sessions per account (schema.sql mirrors).
 */

export type Clipping = {
  id: string;
  title: string;
  /** site path (with anchor) the clip points back to */
  href: string;
  /** the primary source URL, if the claim carries one */
  source?: string;
  /** the dataset's as-of dateline at clip time */
  asOf?: string;
  note?: string;
  clippedAt: string; // ISO
};

export type LocalSession = {
  /** device-local key; stable for the life of the session on this device */
  key: string;
  name: string;
  /** research_sessions.id once the session exists in the account */
  remoteId?: string;
  /** the account this session belongs to; undefined = made while signed out */
  owner?: string;
  /** for orphans: the account last signed in on this device when it was made */
  lastOwner?: string;
  /** the reader chose "keep out" on the merge offer for this orphan */
  declined?: boolean;
  startedAt: string;
  /** last local change (ISO) */
  touchedAt: string;
  /** the touchedAt that was last pushed; differs from touchedAt = pending */
  syncedAt?: string;
  /** research_sessions.updated_at as last seen from the server */
  remoteUpdatedAt?: string;
  /**
   * Clip ids removed here since the last successful push. Sync deletes
   * exactly these from the account — never "whatever isn't in my copy",
   * which would erase clips another device added meanwhile.
   */
  removed?: string[];
  items: Clipping[];
};

/** A session deleted here, awaiting deletion in the account it belongs to. */
export type Tombstone = { uid: string; id: string };

export type Store = {
  v: 2;
  current: string;
  sessions: LocalSession[];
  /** the signed-in account as last known on this device */
  uid?: string;
  /** the account most recently signed in here (kept after sign-out) */
  lastUid?: string;
  /** sessions deleted here, awaiting deletion in their own account only */
  tombstones: Tombstone[];
};

/** What the switcher lists from the account (see session-sync.ts). */
export type RemoteSession = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  count: number;
};

export const SESSION_CAP = 200;
export const ACCOUNT_SESSION_CAP = 50;
export const NAME_MAX = 60;
export const NOTE_MAX = 1000;

export function dateline(d = new Date()): string {
  return d.toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** "Dec 5, 2026", or "Dec 5, 2026 (2)" if that name is taken. */
export function autoName(taken: Iterable<string>, now = new Date()): string {
  const used = new Set(taken);
  const base = dateline(now);
  if (!used.has(base)) return base;
  for (let n = 2; ; n++) {
    const name = `${base} (${n})`;
    if (!used.has(name)) return name;
  }
}

/** A user-typed name, trimmed and bounded; null if nothing usable is left. */
export function cleanName(raw: string): string | null {
  const v = raw.replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
  return v.length > 0 ? v : null;
}

/** A same-site path: "/x", never "//host" or "/" + backslash + "host" (browsers treat both as another site). */
export function isSitePath(href: string): boolean {
  return href.startsWith("/") && href[1] !== "/" && href[1] !== "\\";
}

/**
 * Clips are written from trusted code, but they re-enter from localStorage
 * and from account sync — storage an attacker could reach is one bug away.
 * So on every load: hrefs must be same-site paths, sources http(s); anything
 * else is dropped to a harmless value rather than rendered into an anchor.
 */
export function sanitizeClipping(c: Clipping): Clipping {
  const href = typeof c.href === "string" && isSitePath(c.href) ? c.href : "/";
  const source = typeof c.source === "string" && /^https?:\/\//.test(c.source) ? c.source : undefined;
  const note = typeof c.note === "string" && c.note.length > 0 ? c.note.slice(0, NOTE_MAX) : undefined;
  return {
    id: String(c.id ?? ""),
    title: String(c.title ?? ""),
    href,
    source,
    asOf: typeof c.asOf === "string" ? c.asOf : undefined,
    note,
    clippedAt: typeof c.clippedAt === "string" ? c.clippedAt : new Date(0).toISOString(),
  };
}

function newKey(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  return c?.randomUUID ? c.randomUUID() : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function makeSession(name: string, owner: string | undefined, now = new Date(), lastOwner?: string): LocalSession {
  const iso = now.toISOString();
  return {
    key: newKey(),
    name,
    owner,
    lastOwner: owner ? undefined : lastOwner,
    startedAt: iso,
    touchedAt: iso,
    items: [],
  };
}

export function emptyStore(now = new Date()): Store {
  const s = makeSession(autoName([], now), undefined, now);
  return { v: 2, current: s.key, sessions: [s], tombstones: [] };
}

/**
 * Read whatever is in storage. v1 (one unnamed pile: {session, items})
 * becomes one orphan session — the "legacy clippings" case of §1.4, which is
 * offered to the account once at the first signed-in visit.
 */
export function parseStore(raw: string | null, now = new Date()): Store {
  if (!raw) return emptyStore(now);
  try {
    const p = JSON.parse(raw) as Partial<Store> & { session?: string; items?: Clipping[] };
    if (p && p.v === 2 && Array.isArray(p.sessions)) {
      const sessions = p.sessions
        .filter((s) => s && typeof s.key === "string" && Array.isArray(s.items))
        .map((s) => ({ ...s, name: cleanName(String(s.name ?? "")) ?? autoName([], now), items: s.items.map(sanitizeClipping) }));
      if (sessions.length === 0) return emptyStore(now);
      const current = sessions.some((s) => s.key === p.current) ? (p.current as string) : sessions[0].key;
      return {
        v: 2,
        current,
        sessions,
        uid: typeof p.uid === "string" ? p.uid : undefined,
        lastUid: typeof p.lastUid === "string" ? p.lastUid : undefined,
        tombstones: Array.isArray(p.tombstones)
          ? p.tombstones.filter((t): t is Tombstone => Boolean(t) && typeof t.uid === "string" && typeof t.id === "string")
          : [],
      };
    }
    if (p && Array.isArray(p.items)) {
      const s = makeSession(cleanName(String(p.session ?? "")) ?? autoName([], now), undefined, now);
      s.items = p.items.map(sanitizeClipping);
      if (s.items.length > 0) {
        const first = s.items.reduce((a, c) => (c.clippedAt < a ? c.clippedAt : a), s.items[0].clippedAt);
        s.startedAt = first;
      }
      return { v: 2, current: s.key, sessions: [s], tombstones: [] };
    }
  } catch {
    /* fall through */
  }
  return emptyStore(now);
}

export function currentSession(store: Store): LocalSession {
  return store.sessions.find((s) => s.key === store.current) ?? store.sessions[0];
}

export function isPending(s: LocalSession): boolean {
  return s.touchedAt !== s.syncedAt;
}

/** Worth putting in the account: has clips, or already lives there. */
export function shouldSync(s: LocalSession, uid: string | undefined): boolean {
  return Boolean(uid) && s.owner === uid && (s.items.length > 0 || Boolean(s.remoteId)) && isPending(s);
}

/** The sessions the current reader may see and switch between. */
export function visibleSessions(store: Store): LocalSession[] {
  return store.sessions
    .filter((s) => (store.uid ? s.owner === store.uid : !s.owner && s.lastOwner === store.lastUid))
    .sort((a, b) => (a.touchedAt < b.touchedAt ? 1 : -1));
}

/** Clips on this device that belong to no account. */
export function orphans(store: Store): LocalSession[] {
  return store.sessions.filter((s) => !s.owner && s.items.length > 0);
}

/** Orphans the signed-in account should be offered (§1.4): its own, or unclaimed. */
export function offerable(store: Store): LocalSession[] {
  if (!store.uid) return [];
  return orphans(store).filter((s) => !s.declined && (!s.lastOwner || s.lastOwner === store.uid));
}

function touch(s: LocalSession, now: Date): LocalSession {
  let iso = now.toISOString();
  // Strictly increasing, so a change inside the same millisecond as a sync
  // still reads as pending.
  if (iso <= s.touchedAt) iso = new Date(new Date(s.touchedAt).getTime() + 1).toISOString();
  return { ...s, touchedAt: iso };
}

function mapSession(store: Store, key: string, fn: (s: LocalSession) => LocalSession): Store {
  return { ...store, sessions: store.sessions.map((s) => (s.key === key ? fn(s) : s)) };
}

/** Change the current session's contents (notes, order, removals). */
export function editCurrent(store: Store, fn: (items: Clipping[]) => Clipping[], now = new Date()): Store {
  return mapSession(store, store.current, (s) => {
    const items = fn(s.items).slice(0, SESSION_CAP);
    const kept = new Set(items.map((c) => c.id));
    const gone = s.items.filter((c) => !kept.has(c.id)).map((c) => c.id);
    const removed = gone.length > 0 ? [...new Set([...(s.removed ?? []), ...gone])] : s.removed;
    return touch({ ...s, items, removed }, now);
  });
}

export type ClipResult = "added" | "exists" | "full";

export function clipId(href: string, title: string): string {
  return `${href}|${title}`.slice(0, 200);
}

export function addClip(
  store: Store,
  c: Omit<Clipping, "id" | "clippedAt">,
  now = new Date(),
): { store: Store; result: ClipResult } {
  const cur = currentSession(store);
  const id = clipId(c.href, c.title);
  if (cur.items.some((x) => x.id === id)) return { store, result: "exists" };
  if (cur.items.length >= SESSION_CAP) return { store, result: "full" };
  const clip = sanitizeClipping({ ...c, id, clippedAt: now.toISOString() });
  return {
    store: mapSession(store, cur.key, (s) =>
      touch({ ...s, items: [...s.items, clip], removed: s.removed?.filter((r) => r !== id) }, now),
    ),
    result: "added",
  };
}

export function renameSession(store: Store, key: string, raw: string, now = new Date()): Store {
  const name = cleanName(raw);
  if (!name) return store;
  return mapSession(store, key, (s) => (s.name === name ? s : touch({ ...s, name }, now)));
}

/** "＋ New session": starts empty, becomes current, dateline-named. */
export function startSession(store: Store, takenRemote: Iterable<string> = [], now = new Date()): Store {
  const taken = [...visibleSessions(store).map((s) => s.name), ...takenRemote];
  const s = makeSession(autoName(taken, now), store.uid, now);
  return { ...store, current: s.key, sessions: [...store.sessions, s] };
}

export function switchTo(store: Store, key: string): Store {
  return store.sessions.some((s) => s.key === key) ? { ...store, current: key } : store;
}

/** Delete a session here; if it lives in the account, queue that deletion too. */
export function deleteSession(store: Store, key: string, now = new Date()): Store {
  const gone = store.sessions.find((s) => s.key === key);
  if (!gone) return store;
  const tombstones = gone.remoteId && gone.owner ? [...store.tombstones, { uid: gone.owner, id: gone.remoteId }] : store.tombstones;
  let next: Store = { ...store, sessions: store.sessions.filter((s) => s.key !== key), tombstones };
  if (next.current === key) next = pickCurrent(next, now);
  return next;
}

/** Make the most recently touched visible session current, creating one if none. */
export function pickCurrent(store: Store, now = new Date()): Store {
  const vis = visibleSessions(store);
  if (vis.length > 0) return { ...store, current: vis[0].key };
  const s = makeSession(autoName([], now), store.uid, now);
  return { ...store, current: s.key, sessions: [...store.sessions, s] };
}

/**
 * The auth state changed. Signed out (or the token lapsed): the account's
 * sessions step aside and clipping continues in an orphan session that
 * remembers who was last here, so the same account is offered it back.
 * Signed in: resume that account's last-active session on this device.
 */
export function setAuth(store: Store, uid: string | null, now = new Date()): Store {
  const next = uid ?? undefined;
  const cur = currentSession(store);
  if (next === store.uid && cur && cur.owner === next && (next || cur.lastOwner === store.lastUid)) return store;
  if (!next) {
    // Continue only in an orphan made after this same account left; any
    // other account's leftovers stay put, so they're never offered to it.
    const lastUid = store.uid ?? store.lastUid;
    const signedOut: Store = { ...store, uid: undefined, lastUid };
    const vis = visibleSessions(signedOut);
    if (vis.length > 0) return { ...signedOut, current: vis[0].key };
    const s = makeSession(autoName([], now), undefined, now, lastUid);
    return { ...signedOut, current: s.key, sessions: [...store.sessions, s] };
  }
  // Signing in. An empty orphan carries nothing worth offering: drop it.
  const kept = store.sessions.filter((s) => s.owner || s.items.length > 0);
  return pickCurrent({ ...store, uid: next, lastUid: next, sessions: kept }, now);
}

/**
 * Merge clips into a target list per §1.4: arrival order appended after the
 * existing order; an exact duplicate without a note collapses (the earlier
 * clipped-at wins); a row with a note is never dropped or collapsed — if its
 * id is taken it gets a suffixed id so both rows survive. Stops at the cap;
 * whatever didn't fit is returned as `left`.
 */
export function mergeClips(target: Clipping[], incoming: Clipping[]): { items: Clipping[]; left: Clipping[] } {
  const items = target.map((c) => ({ ...c }));
  const left: Clipping[] = [];
  for (const c of incoming) {
    const i = items.findIndex((x) => x.id === c.id);
    if (i >= 0) {
      const have = items[i];
      if (!c.note || c.note === have.note) {
        if (c.clippedAt < have.clippedAt) items[i] = { ...have, clippedAt: c.clippedAt };
        continue;
      }
      if (!have.note) {
        items[i] = { ...have, note: c.note, clippedAt: c.clippedAt < have.clippedAt ? c.clippedAt : have.clippedAt };
        continue;
      }
      // two different notes on the same claim: keep both rows — unless an
      // earlier merge already kept this exact note under a suffixed id
      if (items.some((x) => x.id.startsWith(`${c.id}#`) && x.note === c.note)) continue;
      let n = 2;
      while (items.some((x) => x.id === `${c.id}#${n}`)) n++;
      if (items.length >= SESSION_CAP) {
        left.push(c);
        continue;
      }
      items.push({ ...c, id: `${c.id}#${n}` });
      continue;
    }
    if (items.length >= SESSION_CAP) {
      left.push(c);
      continue;
    }
    items.push({ ...c });
  }
  return { items, left };
}

/** "Add them" on the §1.4 offer: fold every offerable orphan into the current session. */
export function acceptOrphans(store: Store, now = new Date()): Store {
  if (!store.uid) return store;
  const offer = offerable(store);
  if (offer.length === 0) return store;
  let next = store;
  const cur = currentSession(next);
  if (cur.owner !== store.uid) next = pickCurrent(next, now);
  const incoming = offer.reduce((n, o) => n + o.items.length, 0);
  // Not enough room in the current session: the clips get a new one
  // rather than an "Add" that silently does nothing.
  if (currentSession(next).items.length + incoming > SESSION_CAP) next = startSession(next, [], now);
  const target = currentSession(next);
  let items = target.items;
  const leftovers = new Map<string, Clipping[]>();
  for (const o of offer.sort((a, b) => (a.startedAt < b.startedAt ? -1 : 1))) {
    const r = mergeClips(items, o.items);
    items = r.items;
    if (r.left.length > 0) leftovers.set(o.key, r.left);
  }
  next = mapSession(next, target.key, (s) => touch({ ...s, items }, now));
  return {
    ...next,
    sessions: next.sessions
      .map((s) => (leftovers.has(s.key) ? { ...s, items: leftovers.get(s.key)! } : s))
      .filter((s) => !offer.some((o) => o.key === s.key) || leftovers.has(s.key)),
  };
}

/** "Keep out": leave them on this device, and stop offering. */
export function declineOrphans(store: Store): Store {
  const keys = new Set(offerable(store).map((s) => s.key));
  return { ...store, sessions: store.sessions.map((s) => (keys.has(s.key) ? { ...s, declined: true } : s)) };
}

/* ---------------- reconciling with the account ---------------- */

/**
 * Record a successful push of `pushed` (a snapshot taken before the network
 * call) for account `uid`. If the session was deleted here while the push
 * was in flight, queue the account row it just created for deletion too.
 */
export function markPushed(store: Store, uid: string, pushed: LocalSession, remoteId: string, remoteUpdatedAt: string): Store {
  const s = store.sessions.find((x) => x.key === pushed.key);
  if (!s) {
    if (pushed.remoteId === remoteId && store.tombstones.some((t) => t.id === remoteId)) return store;
    return { ...store, tombstones: [...store.tombstones, { uid, id: remoteId }] };
  }
  if (s.owner !== uid) return store;
  const pushedRemoved = new Set(pushed.removed ?? []);
  return mapSession(store, pushed.key, (x) => ({
    ...x,
    remoteId,
    remoteUpdatedAt,
    syncedAt: pushed.touchedAt,
    removed: (x.removed ?? []).filter((r) => !pushedRemoved.has(r)),
    // name may have been suffixed server-side to stay unique
    name: x.touchedAt === pushed.touchedAt ? pushed.name : x.name,
  }));
}

/**
 * The account copy changed on another device while this one has unsynced
 * work. Clipped text is immutable, so there's nothing to arbitrate per row:
 * keep everything here, add the other device's clips that this one doesn't
 * have (unless removed here), and push the union. Nothing is lost.
 */
export function mergeRemote(store: Store, key: string, remote: RemoteSession, remoteItems: Clipping[], now = new Date()): Store {
  return mapSession(store, key, (s) => {
    const have = new Set(s.items.map((c) => c.id));
    const removed = new Set(s.removed ?? []);
    const extra = remoteItems.filter((c) => !have.has(c.id) && !removed.has(c.id)).map(sanitizeClipping);
    const items = [...s.items, ...extra].slice(0, SESSION_CAP);
    return touch({ ...s, items, remoteUpdatedAt: remote.updated_at }, now);
  });
}

/** Install a session's rows as fetched from the account. */
export function applyPulled(store: Store, remote: RemoteSession, items: Clipping[]): Store {
  const existing = store.sessions.find((s) => s.remoteId === remote.id && s.owner === store.uid);
  const base: LocalSession = existing ?? {
    key: newKey(),
    name: remote.name,
    remoteId: remote.id,
    owner: store.uid,
    startedAt: remote.created_at,
    touchedAt: remote.updated_at,
    items: [],
  };
  const pulled: LocalSession = {
    ...base,
    name: remote.name,
    items: items.map(sanitizeClipping),
    removed: [],
    touchedAt: remote.updated_at,
    syncedAt: remote.updated_at,
    remoteUpdatedAt: remote.updated_at,
  };
  return existing
    ? mapSession(store, existing.key, () => pulled)
    : { ...store, sessions: [...store.sessions, pulled] };
}

export type SyncPlan = {
  /** local sessions to push (pending, owned, worth syncing) */
  push: LocalSession[];
  /** pending sessions the account also changed: fetch, merge, then push */
  merge: RemoteSession[];
  /** remote sessions whose rows should be pulled into existing mirrors */
  pull: RemoteSession[];
  /** local mirrors whose remote row is gone (deleted on another device) */
  drop: string[];
};

/**
 * Compare the local mirror with the account's list. An untouched local
 * copy follows the account (pull); a pending one with no newer account
 * copy is pushed; when both changed, the two are merged, never replaced. Remote sessions this
 * device has never mirrored are *not* pulled here — they're listed in the
 * switcher and fetched on demand.
 */
export function planSync(store: Store, remote: RemoteSession[] | null): SyncPlan {
  const plan: SyncPlan = { push: [], merge: [], pull: [], drop: [] };
  if (!store.uid) return plan;
  const byId = new Map((remote ?? []).map((r) => [r.id, r]));
  for (const s of store.sessions) {
    if (s.owner !== store.uid) continue;
    const r = s.remoteId ? byId.get(s.remoteId) : undefined;
    if (remote && s.remoteId && !r) {
      // gone from the account: a local edit since the last sync wins and
      // re-creates it; otherwise follow the deletion
      if (isPending(s) && s.items.length > 0) plan.push.push({ ...s, remoteId: undefined });
      else plan.drop.push(s.key);
      continue;
    }
    const serverNewer = r && s.remoteUpdatedAt && r.updated_at > s.remoteUpdatedAt;
    if (serverNewer) {
      if (isPending(s)) plan.merge.push(r);
      else plan.pull.push(r);
      continue;
    }
    if (shouldSync(s, store.uid)) plan.push.push(s);
  }
  return plan;
}

export function dropSessions(store: Store, keys: string[], now = new Date()): Store {
  if (keys.length === 0) return store;
  const gone = new Set(keys);
  let next: Store = { ...store, sessions: store.sessions.filter((s) => !gone.has(s.key)) };
  if (gone.has(store.current)) next = pickCurrent(next, now);
  return next;
}

/**
 * First signed-in load on a device with nothing of this account's yet:
 * "Resume, don't fork" — make the account's most recently touched session
 * current instead of a fresh empty one. Returns the remote to fetch, if any.
 */
export function resumeTarget(store: Store, remote: RemoteSession[]): RemoteSession | null {
  if (!store.uid || remote.length === 0) return null;
  const cur = currentSession(store);
  const owned = store.sessions.filter((s) => s.owner === store.uid);
  const onlyEmptyLocal = owned.every((s) => s.items.length === 0 && !s.remoteId);
  if (!onlyEmptyLocal || cur.owner !== store.uid) return null;
  const latest = [...remote].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1))[0];
  return latest;
}

/** After resuming a remote session on a fresh device, drop the placeholder. */
export function replacePlaceholder(store: Store, remoteId: string): Store {
  const target = store.sessions.find((s) => s.remoteId === remoteId);
  if (!target) return store;
  const sessions = store.sessions.filter(
    (s) => s.key === target.key || !(s.owner === store.uid && s.items.length === 0 && !s.remoteId),
  );
  return { ...store, sessions, current: target.key };
}

/* ---------------- export ---------------- */

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** The session as Markdown, with full citations — the export-then-delete escape hatch. */
export function sessionMarkdown(name: string, items: Clipping[], origin = "", now = new Date()): string {
  const lines = [
    `# Research brief — ${name}`,
    "",
    `Compiled ${fmtDate(now.toISOString())} · ${items.length} item${items.length === 1 ? "" : "s"}`,
    "",
    "Compiled from the Burbank Civic Dashboard (unofficial; cite the primary sources below).",
    "",
  ];
  items.forEach((c, i) => {
    lines.push(`## ${i + 1}. ${c.title}`, "");
    if (c.note) lines.push(`*Note:* ${c.note}`, "");
    if (c.source) lines.push(`- Primary source: ${c.source}`);
    lines.push(`- Via: ${origin}${c.href}`);
    lines.push(`- ${c.asOf ? `Data as of ${c.asOf} · ` : ""}clipped ${fmtDate(c.clippedAt)} · accessed ${fmtDate(now.toISOString())}`);
    lines.push("");
  });
  return lines.join("\n");
}
