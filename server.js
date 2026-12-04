const http = require("http");
const fs = require("fs");
const path = require("path");

const directory = path.join(__dirname, "data");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

http.createServer((req, res) => {
  const requestedPath = decodeURIComponent(req.url.split("?")[0]);
  const file = path.resolve(
    directory,
    "." + (requestedPath === "/" ? "/index.html" : requestedPath)
  );

  if (!file.startsWith(directory + path.sep) && file !== path.join(directory, "index.html")) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(file, (error, content) => {
    if (error) {
      res.writeHead(404);
      return res.end("File not found");
    }

    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "text/plain"
    });

    res.end(content);
  });
}).listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});