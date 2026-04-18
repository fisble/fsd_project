import express from "express";
import jwt from "jsonwebtoken";
import { setSlaRule, getAllSlaRules } from "../models/SLA.js";

const router = express.Router();

// Middleware: JWT authentication
function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });
  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
}

// Middleware: Role check
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: Insufficient role" });
    }
    next();
  };
}

// Set SLA rule (Admin)
router.post("/", authenticateJWT, requireRole("ADMIN"), async (req, res) => {
  try {
    const { priority, responseLimit, resolutionLimit } = req.body;
    if (!priority || !responseLimit || !resolutionLimit) return res.status(400).json({ message: "All fields required" });
    await setSlaRule(priority, responseLimit, resolutionLimit);
    res.json({ message: "SLA rule set" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all SLA rules (Admin)
router.get("/", authenticateJWT, requireRole("ADMIN"), async (req, res) => {
  try {
    const rules = await getAllSlaRules();
    res.json(rules);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
