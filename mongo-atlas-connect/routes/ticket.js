import express from "express";
import jwt from "jsonwebtoken";
import { createTicket, getTicketsByRole, assignAgentAndRespond, resolveTicket, markTicketBreached, getTicketById } from "../models/Ticket.js";
import { getSlaRule } from "../models/SLA.js";
import { ObjectId } from "mongodb";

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

// Create ticket (Requester)
router.post("/", authenticateJWT, requireRole("REQUESTER"), async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    if (!title || !description || !priority) return res.status(400).json({ message: "All fields required" });
    const ticketId = await createTicket({ title, description, priority, requesterId: req.user.userId });
    res.status(201).json({ message: "Ticket created", ticketId });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// List tickets (role-based)
router.get("/", authenticateJWT, async (req, res) => {
  try {
    const tickets = await getTicketsByRole(req.user.userId, req.user.role);
    res.json(tickets);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Agent responds/assigns self
router.post("/:id/respond", authenticateJWT, requireRole("AGENT"), async (req, res) => {
  try {
    await assignAgentAndRespond(req.params.id, req.user.userId);
    res.json({ message: "Ticket assigned and responded" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Agent resolves ticket
router.post("/:id/resolve", authenticateJWT, requireRole("AGENT"), async (req, res) => {
  try {
    await resolveTicket(req.params.id);
    res.json({ message: "Ticket resolved" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// SLA & breach check (run on demand or via cron in real app)
router.post("/:id/check-sla", authenticateJWT, async (req, res) => {
  try {
    const ticket = await getTicketById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    if (ticket.breached) return res.json({ breached: true, breachType: ticket.breachType });
    const sla = await getSlaRule(ticket.priority);
    if (!sla) return res.status(400).json({ message: "No SLA rule for this priority" });
    const now = new Date();
    // Response breach
    if (!ticket.responseAt) {
      const elapsed = (now - ticket.createdAt) / 1000 / 60; // minutes
      if (elapsed > sla.responseLimit) {
        await markTicketBreached(ticket._id, "RESPONSE");
        return res.json({ breached: true, breachType: "RESPONSE" });
      }
    }
    // Resolution breach
    if (!ticket.resolvedAt) {
      const elapsed = (now - ticket.createdAt) / 1000 / 60; // minutes
      if (elapsed > sla.resolutionLimit) {
        await markTicketBreached(ticket._id, "RESOLUTION");
        return res.json({ breached: true, breachType: "RESOLUTION" });
      }
    }
    res.json({ breached: false });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
