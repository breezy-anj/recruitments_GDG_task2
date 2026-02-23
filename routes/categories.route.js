import { Router } from "express";
import Category from "../models/category.model.js";
import Task from "../models/task.model.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const newCategory = new Category({ name });
    await newCategory.save();
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id/tasks", async (req, res) => {
  try {
    const { id } = req.params;
    const tasks = await Task.find({ categoryId: id });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
