const fs = require("fs");
const http = require("http");
const path = require("path");

const HOST = "127.0.0.1";
const PORT = 8123;
const ROOT = __dirname;

// Change the PARTYTOWN_LIB variable to your partytown/lib path.
const PARTYTOWN_LIB = path.resolve(
  "E:\\node_modules\\@qwik.dev\\partytown\\lib"
);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".map": "application/json; charset=utf-8"
};

const COMMON_HEADERS = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
  "Cross-Origin-Resource-Policy": "same-origin"
};

function send(res, status, headers, body) {
  res.writeHead(status, { ...COMMON_HEADERS, ...headers });
  res.end(body);
}

function safeJoin(root, requestPath) {
  const resolved = path.normalize(path.join(root, requestPath));
  if (!resolved.startsWith(root)) {
    return null;
  }
  return resolved;
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      send(res, 404, { "content-type": "text/plain; charset=utf-8" }, "Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    send(res, 200, { "content-type": MIME[ext] || "application/octet-stream" }, data);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  let pathname = url.pathname;

  if (pathname === "/") {
    pathname = "/index.html";
  }

  if (pathname.startsWith("/~partytown/")) {
    const relative = pathname.slice("/~partytown/".length);
    const filePath = safeJoin(PARTYTOWN_LIB, relative);
    if (!filePath) {
      send(res, 400, { "content-type": "text/plain; charset=utf-8" }, "Bad path");
      return;
    }
    serveFile(res, filePath);
    return;
  }

  const filePath = safeJoin(ROOT, pathname.slice(1));
  if (!filePath) {
    send(res, 400, { "content-type": "text/plain; charset=utf-8" }, "Bad path");
    return;
  }
  serveFile(res, filePath);
}).listen(PORT, HOST, () => {
  console.log(`PoC server running at http://${HOST}:${PORT}/`);
  console.log(`Serving Partytown lib from ${PARTYTOWN_LIB}`);
});
