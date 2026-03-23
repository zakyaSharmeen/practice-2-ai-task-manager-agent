import express from "express";
import cors from "cors";
import { runAgent } from "./agent.js";

const app = express();
app.use(cors());
app.use(express.json());

let todos = [];

// GET
app.get("/todos", (req, res) => {
  res.json({ todos });
});

// ADD
app.post("/add", (req, res) => {
  todos.push({ task: req.body.task });
  res.json({ todos });
});

// DELETE
app.post("/delete", (req, res) => {
  todos = todos.filter((t) => t.task !== req.body.task);
  res.json({ todos });
});

// UPDATE
app.post("/update", (req, res) => {
  const { oldTask, newTask } = req.body;

  todos = todos.map((t) => (t.task === oldTask ? { task: newTask } : t));

  res.json({ todos });
});

// 🤖 AGENT (MULTI ACTION)
app.post("/agent", async (req, res) => {
  const { input } = req.body;

  const actions = await runAgent(input);

  actions.forEach((a) => {
    if (a.action === "ADD") {
      todos.push({ task: a.task });
    }

    if (a.action === "DELETE") {
      todos = todos.filter((t) => t.task !== a.task);
    }

    if (a.action === "UPDATE") {
      const [oldTask, newTask] = a.task.split("→");

      todos = todos.map((t) =>
        t.task === oldTask?.trim() ? { task: newTask?.trim() } : t,
      );
    }
  });

  res.json({ todos, actions });
});

app.listen(5000, () => console.log("Backend running :::::::::::::::::::::"));
