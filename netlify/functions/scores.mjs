import { getStore } from "@netlify/blobs";

// Shared ranking for Mole Slayer.
// GET  /api/scores?me=<playerId>  -> top 100 [{name,best,plays,me}]
// POST /api/scores {id,name,score,seconds} -> the player's record
const MAX_SCORE = 100000;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default async (req) => {
  const store = getStore({ name: "mole-slayer", consistency: "strong" });

  if (req.method === "GET") {
    const me = new URL(req.url).searchParams.get("me") || "";
    const { blobs } = await store.list({ prefix: "p/" });
    const rows = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))).filter(
      (r) => r && typeof r.best === "number"
    );
    rows.sort((a, b) => b.best - a.best || a.updatedAt.localeCompare(b.updatedAt));
    // player ids stay on the server; the list only says which row is yours
    return json(rows.slice(0, 100).map((r) => ({ name: r.name, best: r.best, plays: r.plays, me: r.id === me })));
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: "อ่านข้อมูลไม่ได้" }, 400);
    }
    const id = String(body.id || "");
    const score = Number(body.score);
    const seconds = Number(body.seconds) || 0;
    if (!/^[a-z0-9]{16,40}$/.test(id)) return json({ error: "player id ไม่ถูกต้อง" }, 400);
    if (!Number.isInteger(score) || score < 0 || score > MAX_SCORE) return json({ error: "คะแนนไม่ถูกต้อง" }, 400);
    const name = String(body.name || "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 20) || "ผู้เล่นนิรนาม";

    const key = "p/" + id;
    const prev = await store.get(key, { type: "json" });
    const rec = {
      id,
      name,
      best: Math.max(score, prev?.best || 0),
      last: score,
      lastSeconds: seconds,
      plays: (prev?.plays || 0) + 1,
      updatedAt: new Date().toISOString(),
    };
    await store.setJSON(key, rec);
    return json({ name: rec.name, best: rec.best, plays: rec.plays });
  }

  return json({ error: "method not allowed" }, 405);
};

export const config = { path: "/api/scores" };
