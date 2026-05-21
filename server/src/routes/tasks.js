import express from "express";
import { protect } from "../middleware/auth.js";
import { Task } from "../models/Task.js";
import { logActivity } from "../utils.js";

export const taskRouter = express.Router();

taskRouter.use(protect);

taskRouter.get("/", async (req, res, next) => {
  try {
    const filter = req.user.role === "Admin" ? {} : { createdBy: req.user._id };
    const tasks = await Task.find(filter).populate("createdBy", "name email").sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
});

taskRouter.post("/", async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Task title is required" });
    }

    const task = await Task.create({
      title,
      description,
      status,
      createdBy: req.user._id
    });

    await logActivity({ action: "TASK_CREATED", user: req.user._id, task: task._id });
    return res.status(201).json({ task });
  } catch (error) {
    return next(error);
  }
});

taskRouter.patch("/:id", async (req, res, next) => {
  try {
    const filter = { _id: req.params.id };
    if (req.user.role !== "Admin") {
      filter.createdBy = req.user._id;
    }

    const task = await Task.findOneAndUpdate(
      filter,
      {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status
      },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await logActivity({ action: "TASK_UPDATED", user: req.user._id, task: task._id });
    return res.json({ task });
  } catch (error) {
    return next(error);
  }
});

taskRouter.delete("/:id", async (req, res, next) => {
  try {
    const filter = { _id: req.params.id };
    if (req.user.role !== "Admin") {
      filter.createdBy = req.user._id;
    }

    const task = await Task.findOneAndDelete(filter);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await logActivity({
      action: "TASK_DELETED",
      user: req.user._id,
      metadata: { taskId: task._id, title: task.title }
    });

    return res.json({ message: "Task deleted" });
  } catch (error) {
    return next(error);
  }
});

