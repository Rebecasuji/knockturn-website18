import { isBot } from "./isBot";
import { query } from "./db";
import { Express } from "express";
import { createServer, Server } from "http";
import { getServices, getServiceById, addService, updateService, deleteService } from "./storage";

export function registerRoutes(app: Express): Server {
  app.get("/api/services", async (_req, res) => {
    try {
      const services = await getServices();
      res.json(services);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  });

  app.get("/api/services/:id", async (req, res) => {
    try {
      const service = await getServiceById(Number(req.params.id));
      if (!service) return res.status(404).json({ message: "Service not found" });
      res.json(service);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  });

  app.post("/api/services", async (req, res) => {
    try {
      const service = await addService(req.body);
      res.json(service);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  });

  app.put("/api/services/:id", async (req, res) => {
    try {
      const service = await updateService(Number(req.params.id), req.body);
      if (!service) return res.status(404).json({ message: "Service not found" });
      res.json(service);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  });

  app.delete("/api/services/:id", async (req, res) => {
    try {
      const success = await deleteService(Number(req.params.id));
      res.json({ success });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error" });
    }
  });

  return createServer(app);
}

// OG meta for property sharing
export function registerOgRoutes(app: any) {
  app.get("/:category/:id", async (req: any, res: any, next: any) => {
    try {
      const ua = req.headers["user-agent"] || "";

      // Let normal users go to React
      if (!isBot(ua)) return next();

      const { id, category } = req.params;

      const result = await query(
        `SELECT title, description, images, location
         FROM public.services
         WHERE id = $1 AND published = true
         LIMIT 1`,
        [id]
      );

      if (!result.rows.length) return res.sendStatus(404);

      const p = result.rows[0];
      const image =
        p.images?.[0] ||
        "https://YOUR_DOMAIN.com/og-default.jpg";

      const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${p.title}</title>

<meta property="og:type" content="website" />
<meta property="og:site_name" content="Knockturn Private Limited" />
<meta property="og:title" content="${p.title}" />
<meta property="og:description" content="${p.description || p.location}" />
<meta property="og:image" content="${image}" />
<meta property="og:url" content="https://YOUR_DOMAIN.com/${category}/${id}" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${p.title}" />
<meta name="twitter:description" content="${p.description || p.location}" />
<meta name="twitter:image" content="${image}" />
</head>
<body></body>
</html>
`;

      res.setHeader("Content-Type", "text/html");
      return res.send(html);
    } catch (err) {
      next(err);
    }
  });
}

