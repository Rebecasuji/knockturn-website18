// server/index.ts
import dotenv from "dotenv";
dotenv.config(); // MUST be first

import express, { type Request, Response, NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";

import { registerRoutes, registerOgRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

// Needed for ES modules (__dirname replacement)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

// --------------------
// Body parsing
// --------------------
app.use(
  express.json({
    limit: "50mb",
    verify: (req, _res, buf) => {
      (req as any).rawBody = buf;
    },
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  })
);

// --------------------
// Request logging
// --------------------
app.use((req, res, next) => {
  const start = Date.now();
  let capturedJson: any;
  const originalJson = res.json.bind(res);

  res.json = (body: any) => {
    capturedJson = body;
    return originalJson(body);
  };

  res.on("finish", () => {
    if (req.path.startsWith("/api")) {
      let logLine = `${req.method} ${req.path} ${res.statusCode} in ${
        Date.now() - start
      }ms`;
      if (capturedJson) logLine += ` :: ${JSON.stringify(capturedJson)}`;
      if (logLine.length > 120) logLine = logLine.slice(0, 119) + "…";
      log(logLine);
    }
  });

  next();
});

// --------------------
// Health check (recommended for Render)
/// --------------------
app.get("/health", (_req, res) => {
  res.status(200).send("OK");
});

// --------------------
// Bootstrap
// --------------------
(async () => {
  // 1️⃣ API routes
  const server = await registerRoutes(app);

  // 2️⃣ OG routes (before frontend)
  registerOgRoutes(app);

  // --------------------
  // Error handler
  // --------------------
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    log(`Error: ${message} (status ${status})`);
  });

  // --------------------
  // Dev vs Prod
  // --------------------
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    // Serve built frontend from client/dist
    serveStatic(app);
  }

  // --------------------
  // Render-compatible server start
  // --------------------
  const port = Number(process.env.PORT || 5000);

  console.log(
    "DATABASE_URL loaded:",
    process.env.DATABASE_URL ? "YES" : "NO"
  );

  server.listen(port, "0.0.0.0", () => {
    log(`Server running on port ${port}`);
  });
})();
