import express from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import { ActivityLog } from "../models/ActivityLog.js";
import { Task } from "../models/Task.js";
import { User } from "../models/User.js";
import { sanitizeUser } from "../utils.js";

export const adminRouter = express.Router();

adminRouter.use(protect, adminOnly);

adminRouter.get("/users", async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json({ users: users.map(sanitizeUser) });
  } catch (error) {
    return next(error);
  }
});

adminRouter.delete("/users/:id", async (req, res, next) => {
  try {
    if (req.params.id === String(req.user._id)) {
      return res.status(400).json({ message: "Admins cannot delete their own account" });
    }

    await Task.deleteMany({ createdBy: req.params.id });
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User deleted" });
  } catch (error) {
    return next(error);
  }
});

adminRouter.patch("/users/:id/status", async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

adminRouter.get("/tasks", async (req, res, next) => {
  try {
    const tasks = await Task.find().populate("createdBy", "name email").sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
});

adminRouter.get("/activity-logs", async (req, res, next) => {
  try {
    const logs = await ActivityLog.find()
      .populate("user", "name email role")
      .populate("task", "title status")
      .sort({ createdAt: -1 })
      .limit(200);

    return res.json({ logs });
  } catch (error) {
    return next(error);
  }
});

adminRouter.get("/analytics", async (req, res, next) => {
  try {
    const [totalUsers, totalTasks, completedTasks, pendingTasks] = await Promise.all([
      User.countDocuments(),
      Task.countDocuments(),
      Task.countDocuments({ status: "Completed" }),
      Task.countDocuments({ status: "Pending" })
    ]);

    return res.json({
      analytics: {
        totalUsers,
        totalTasks,
        completedTasks,
        pendingTasks
      }
    });
  } catch (error) {
    return next(error);
  }
});

