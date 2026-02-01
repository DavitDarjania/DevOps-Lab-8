const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    res.writeHead(200, "OK", {
      "content-type": "text/plain",
    });
    res.end("Home Page");
  } else if (req.url == "/about") {
    res.writeHead(200, "OK", {
      "content-type": "text/plain",
    });
    res.end("About Page");
  } else {
    res.writeHead(404, "Page Not Found", {
      "content-type": "text/plain",
    });
    res.end("Page Not Found Error 404");
  }
});

server.listen(3000, () => {
  console.log("server running on port 3000!");
});
