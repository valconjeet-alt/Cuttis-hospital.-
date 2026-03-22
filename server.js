const express = require("express");
const path = require("path");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

// Gzip compression for all responses
app.use(compression());

// Long-term cache for hashed static assets (JS, CSS, images)
app.use(
  "/assets",
  express.static(path.join(PUBLIC_DIR, "assets"), {
    maxAge: "1y",
    immutable: true,
  })
);

// Short cache for index.html (must revalidate)
app.use(
  express.static(PUBLIC_DIR, {
    maxAge: "1h",
    setHeaders(res, filePath) {
      if (filePath.endsWith("index.html")) {
        res.setHeader("Cache-Control", "no-cache");
      }
    },
  })
);

// SPA fallback — any unknown route returns index.html
app.get("*", (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Cuttis Hospital server running on port ${PORT}`);
});
