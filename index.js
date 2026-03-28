import express from "express";

const app = express();

app.get("/", (req, res) => {
  console.log(req.ip);
  res.send("Hello World");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer Joke",
      content:
        "Why do programmers prefer dark mode? Because light attracts bugs.",
    },
    {
      id: 2,
      title: "HTML Joke",
      content:
        "I asked my HTML friend to break up with CSS. He said, 'Sorry bro, we are strongly linked.'",
    },
    {
      id: 3,
      title: "Database Joke",
      content:
        "Why did the database administrator leave his wife? She had too many relationships.",
    },
    {
      id: 4,
      title: "JavaScript Joke",
      content:
        "Why was the JavaScript developer sad? Because he didn’t know how to 'null' his feelings.",
    },
    {
      id: 5,
      title: "Bug Joke",
      content:
        "A programmer’s wife tells him: Go to the store and buy a loaf of bread. If they have eggs, buy 12. He comes back with 12 loaves of bread.",
    },
    {
      id: 6,
      title: "Coding Joke",
      content:
        "99 little bugs in the code, 99 little bugs. Take one down, patch it around, 127 little bugs in the code.",
    },
    {
      id: 7,
      title: "Stack Overflow Joke",
      content:
        "I asked a question on Stack Overflow. Now my code works but I have no idea why.",
    },
    {
      id: 8,
      title: "Developer Joke",
      content:
        "There are only 10 types of people in the world: those who understand binary and those who don’t.",
    },
    {
      id: 9,
      title: "Frontend Joke",
      content: "Frontend developers do it with style.",
    },
    {
      id: 10,
      title: "Backend Joke",
      content: "Backend developers do it behind the scenes.",
    },
  ];

  res.send(jokes);
});
const port = 3000;

app.listen(port, () => {
  console.log(`server at http://localhost:${port}/`);
});
