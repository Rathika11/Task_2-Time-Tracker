import Task from "../models/Task.js";
import { tasksToCsv } from "../utils/csvHelper.js";

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId;
    if (!title) return res.status(400).json({ error: "Title is required" });

    const task = await Task.create({ title, description, userId });
    res.status(201).json(task);
  } catch (err) {
    console.error("createTask error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const listTasks = async (req, res) => {
  try {
    const userId = req.userId;
    const tasks = await Task.find({ userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error("listTasks error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const startTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.userId;
    const task = await Task.findOne({ _id: taskId, userId });
    if (!task) return res.status(404).json({ error: "Task not found" });

    const running = task.timeEntries.some(e => !e.end);
    if (running) return res.status(400).json({ error: "A timer is already running for this task" });

    task.timeEntries.push({ start: new Date() });
    await task.save();
    res.json(task);
  } catch (err) {
    console.error("startTask error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const stopTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.userId;
    const task = await Task.findOne({ _id: taskId, userId });
    if (!task) return res.status(404).json({ error: "Task not found" });

    const idx = [...task.timeEntries].reverse().findIndex(e => !e.end);
    if (idx === -1) return res.status(400).json({ error: "No running timer for this task" });

    const realIdx = task.timeEntries.length - 1 - idx;
    const entry = task.timeEntries[realIdx];

    entry.end = new Date();
    entry.durationSec = Math.round((new Date(entry.end) - new Date(entry.start)) / 1000);
    task.totalSeconds = (task.totalSeconds || 0) + entry.durationSec;

    await task.save();
    res.json(task);
  } catch (err) {
    console.error("stopTask error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const t = await Task.findOne({ _id: req.params.id, userId: req.userId });
    if (!t) return res.status(404).json({ error: "Task not found" });
    res.json(t);
  } catch (err) {
    console.error("getTask error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const exportCsv = async (req, res) => {
  try {
    const userId = req.userId;
    const tasks = await Task.find({ userId });
    const csv = tasksToCsv(tasks);

    res.header("Content-Type", "text/csv");
    res.attachment("tasks_summary.csv");
    res.send(csv);
  } catch (err) {
    console.error("exportCsv error:", err);
    res.status(500).json({ error: err.message });
  }
};
