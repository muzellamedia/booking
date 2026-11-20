import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const port = Number(process.env.PORT || 3000);
const apiKey = process.env.ELEVENLABS_API_KEY;
const pagePath = fileURLToPath(new URL("./eleven.html", import.meta.url));

createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  if (request.method === "GET" && url.pathname === "/") {
    try {
      const page = await readFile(pagePath);
      response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      response.end(page);
    } catch {
      response.writeHead(500).end("Could not load eleven.html");
    }
    return;
  }

  if (request.method === "GET" && url.pathname === "/scribe-token") {
    const type = url.searchParams.get("type");
    if (!apiKey) {
      response.writeHead(500, { "content-type": "application/json" });
      response.end(JSON.stringify({ error: "Set ELEVENLABS_API_KEY before starting the server." }));
      return;
    }
    if (type !== "realtime_scribe" && type !== "batch_scribe") {
      response.writeHead(400, { "content-type": "application/json" });
      response.end(JSON.stringify({ error: "Invalid token type." }));
      return;
    }
    try {
      const upstream = await fetch(`https://api.elevenlabs.io/v1/single-use-token/${type}`, {
        method: "POST",
        headers: { "xi-api-key": apiKey }
      });
      const body = await upstream.text();
      response.writeHead(upstream.status, {
        "content-type": "application/json",
        "cache-control": "no-store"
      });
      response.end(body);
    } catch {
      response.writeHead(502, { "content-type": "application/json" });
      response.end(JSON.stringify({ error: "Could not reach ElevenLabs." }));
    }
    return;
  }

  response.writeHead(404).end("Not found");
}).listen(port, "127.0.0.1", () => {
  console.log(`Open http://localhost:${port}`);
  if (!apiKey) console.log("Set ELEVENLABS_API_KEY in the environment before using transcription.");
});
