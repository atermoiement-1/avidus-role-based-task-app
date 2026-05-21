import jwt from "jsonwebtoken";
import { ActivityLog } from "./models/ActivityLog.js";

export function signToken(user) {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function sanitizeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt
  };
}

export async function logActivity({ action, user, task = null, metadata = {} }) {
  await ActivityLog.create({ action, user, task, metadata });
}

