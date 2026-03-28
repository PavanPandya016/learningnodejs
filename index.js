import express from "express";

const app = express();

app.get("/", (req, res) => {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = forwarded ? forwarded.split(",")[0].trim() : req.ip;

  console.log(ip);
  res.send(ip);
});
const port = 3000;

app.listen(port, () => {
  console.log(`server at http://localhost:${port}/`);
});
