import { getStore } from "@netlify/blobs";

const THEMES = ["croco", "zoremi"];

export default async (req) => {
  const url = new URL(req.url);
  const theme = url.searchParams.get("theme");
  if (!THEMES.includes(theme)) {
    return new Response("unknown theme", { status: 400 });
  }
  const store = getStore("goals");

  if (req.method === "GET") {
    const data = await store.get(theme, { type: "json" });
    return Response.json(Array.isArray(data) ? data : []);
  }
  if (req.method === "PUT") {
    const body = await req.json();
    if (!Array.isArray(body)) return new Response("bad body", { status: 400 });
    await store.setJSON(theme, body.slice(0, 500));
    return Response.json({ ok: true });
  }
  return new Response("method not allowed", { status: 405 });
};
