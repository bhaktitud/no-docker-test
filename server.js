const http = require("node:http");
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ ok: true }));
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end("<h1>Hello from Aurora Auto Build 🚀</h1><p>No Dockerfile required.</p>");
}).listen(port, host, () => console.log(`Listening on ${host}:${port}`));
