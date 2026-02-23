import { Router } from "express";
import Task from "../models/task.model.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, completed, categoryId } = req.body;

    if (!title || !categoryId) {
      return res
        .status(400)
        .json({ message: "Title and Category ID are required" });
    }

    const newTask = new Task({
      title,
      description,
      completed: completed || false,
      categoryId,
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/:id/complete", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { completed: true },
      { new: true },
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/category/:categoryId", async (req, res) => {
  try {
    const { categoryId } = req.params;
    const tasks = await Task.find({ categoryId });

    if (tasks.length === 0) {
      return res
        .status(404)
        .json({ message: "No tasks found for this category" });
    }

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
