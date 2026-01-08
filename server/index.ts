// server/index.ts
import dotenv from "dotenv";
dotenv.config(); // MUST be first

import express, { type Request, Response, NextFunction } from "express";

import { registerRoutes, registerOgRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

// JSON + URL parsing
app.use(
  express.json({
    limit: "50mb",
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  })
);

// Logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  let capturedJson: any;
  const origJson = res.json;

  res.json = function (body, ...args) {
    capturedJson = body;
    return origJson.apply(res, [body, ...args]);
  };

  res.on("finish", () => {
    if (req.path.startsWith("/api")) {
      let logLine = `${req.method} ${req.path} ${res.statusCode} in ${
        Date.now() - start
      }ms`;
      if (capturedJson) logLine += ` :: ${JSON.stringify(capturedJson)}`;
      if (logLine.length > 80) logLine = logLine.slice(0, 79) + "…";
      log(logLine);
    }
  });

  next();
});

// Main async bootstrap
(async () => {
  // 1️⃣ API routes
  const server = await registerRoutes(app);

  // 2️⃣ OG routes (MUST be before Vite/static)
  registerOgRoutes(app);

  // Error handling
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    log(`Error: ${message} (status ${status})`);
  });

  // Dev vs Production
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const host = process.platform === "win32" ? "localhost" : "0.0.0.0";
  const port = Number(process.env.PORT || 5000);

  console.log(
    "DATABASE_URL loaded:",
    process.env.DATABASE_URL ? "YES" : "NO"
  );

  server.listen(port, host, () =>
    log(`Server running on http://${host}:${port}`)
  );
})();
