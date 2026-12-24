import http from "node:http";
import { readFile } from "node:fs/promises";

const base = "https://portal.oouagoiwoye.edu.ng/status/view-courses.php";
const types = { ".html": "text/html", ".js": "text/javascript" };

http
  .createServer(async (req, res) => {
    try {
      if (req.url === "/api/courses") {
        const r = await fetch(
          `${base}?level=200&session=2025%2F2026&semester=RAIN&id=SCI%2F25%2F26%2F1907`,
          { redirect: "manual" },
        );
        res.setHeader(
          "Content-Type",
          r.headers.get("content-type") || "text/plain",
        );
        res.end(await r.text());
        return;
      }
      const file = req.url === "/" ? "index.html" : req.url.slice(1);
      res.setHeader(
        "Content-Type",
        types[file.endsWith(".js") ? ".js" : ".html"],
      );
      res.end(await readFile(file));
    } catch (e) {
      res.statusCode = 500;
      res.end(e.message);
    }
  })
  .listen(3000, () => console.log("http://localhost:3000"));
