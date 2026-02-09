const express = require("express");

const app = express();

PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ message: "Hello from a container!", service: "hello node" });
});

app.get("/readyz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
