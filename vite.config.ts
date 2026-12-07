import path from "path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { CivicAIClient } from "./server/gemini";

function civicApi(apiKey: string, modelName?: string): Plugin {
  return {
    name: "local-civic-api",
    configureServer(server) {
      server.middlewares.use("/api/civic", async (req, res) => {
        const send = (status: number, payload: object) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json");
          res.setHeader("Cache-Control", "no-store");
          res.end(JSON.stringify(payload));
        };
        const host = req.headers.host || "";
        if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ||
            req.headers.origin !== "http://" + host) return send(403, { error: "Local same-origin requests only." });
        if (req.method !== "POST" || !req.headers["content-type"]?.startsWith("application/json")) return send(415, { error: "JSON POST required." });
        if (!apiKey) return send(503, { error: "Set GEMINI_API_KEY in .env.local and restart Vite." });
        const route = req.url?.split("?")[0];
        if (route !== "/analyze" && route !== "/ask") return send(404, { error: "Unknown action." });
        try {
          let bytes = 0;
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            bytes += buffer.length;
            if (bytes > 12 * 1024 * 1024) { send(413, { error: "Document too large." }); return; }
            chunks.push(buffer);
          }
          let body: any;
          try { body = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return send(400, { error: "Invalid JSON." }); }
          if (!body || typeof body.language !== "string" || body.language.length > 80) return send(400, { error: "Invalid language." });
          const ai = new CivicAIClient(apiKey, modelName);
          if (route === "/analyze") {
            const allowed = ["application/pdf", "image/png", "image/jpeg", "image/webp"];
            if (!allowed.includes(body.mimeType) || typeof body.fileData !== "string" ||
                !body.fileData.startsWith("data:" + body.mimeType + ";base64,"))
              return send(400, { error: "Unsupported document format." });
            return send(200, { data: await ai.analyzeDocument(body.fileData, body.mimeType, body.language) });
          }
          if (typeof body.question !== "string" || body.question.length > 4000 ||
              !body.context || typeof body.context.title !== "string" || JSON.stringify(body.context).length > 40000)
            return send(400, { error: "Invalid question or context." });
          return send(200, { data: await ai.askFollowUp(body.question, body.context, body.language) });
        } catch {
          return send(502, { error: "AI request failed. Check local configuration and provider availability." });
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    server: { port: 3000, host: "127.0.0.1", strictPort: true },
    plugins: [react(), civicApi(env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || "", env.GEMINI_MODEL || undefined)],
    resolve: { alias: { "@": path.resolve(__dirname, ".") } },
  };
});
