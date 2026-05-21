import express from "express";
import { protect } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { logActivity, sanitizeUser, signToken } from "../utils.js";

export const authRouter = express.Router();

authRouter.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const user = await User.create({ name, email, password });
    const token = signToken(user);

    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.status !== "Active") {
      return res.status(403).json({ message: "Account is inactive" });
    }

    await logActivity({
      action: "LOGIN",
      user: user._id,
      metadata: { email: user.email }
    });

    return res.json({ token: signToken(user), user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

authRouter.get("/me", protect, (req, res) => {
  return res.json({ user: sanitizeUser(req.user) });
});

