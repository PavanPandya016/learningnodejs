import express from "express";

const app = express();

app.get("/", (req, res) => {
  console.log(req.ip);
  res.send(req.ip);
});
const port = 3000;

app.listen(port, () => {
  console.log(`server at http://localhost:${port}/`);
});
