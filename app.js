const http = require("http");

const PORT = process.env.PORT || 3000;

const createMessage = () => "Hello from Jenkins CI/CD pipeline!";

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end(createMessage() + "\n");
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
    process.exit(1);
  }

  console.error(err);
  process.exit(1);
});

// Only start the server if this file is run directly (not when imported in tests)
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = {
  server,
  createMessage,
};