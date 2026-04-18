import { ObjectId } from "mongodb";
import { getDB } from "../db.js";

const TICKETS_COLLECTION = "tickets";

// Create a new ticket
export async function createTicket({ title, description, priority, requesterId }) {
  const db = getDB();
  const ticket = {
    title,
    description,
    priority, // Low | Medium | High
    status: "Open", // Open | In Progress | Resolved
    requesterId: new ObjectId(requesterId),
    agentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    responseAt: null,
    resolvedAt: null,
    breached: false,
    breachType: null // "RESPONSE" | "RESOLUTION" | null
  };
  const result = await db.collection(TICKETS_COLLECTION).insertOne(ticket);
  return result.insertedId;
}

// Get tickets by user role
export async function getTicketsByRole(userId, role) {
  const db = getDB();
  if (role === "REQUESTER") {
    return db.collection(TICKETS_COLLECTION).find({ requesterId: new ObjectId(userId) }).toArray();
  } else if (role === "AGENT") {
    return db.collection(TICKETS_COLLECTION).find({ agentId: new ObjectId(userId) }).toArray();
  } else {
    return db.collection(TICKETS_COLLECTION).find({}).toArray();
  }
}

// Assign agent to ticket and update status
export async function assignAgentAndRespond(ticketId, agentId) {
  const db = getDB();
  const ticket = await db.collection(TICKETS_COLLECTION).findOne({ _id: new ObjectId(ticketId) });
  if (!ticket) throw new Error("Ticket not found");
  if (!ticket.responseAt) {
    await db.collection(TICKETS_COLLECTION).updateOne(
      { _id: new ObjectId(ticketId) },
      { $set: { agentId: new ObjectId(agentId), status: "In Progress", responseAt: new Date(), updatedAt: new Date() } }
    );
  } else {
    await db.collection(TICKETS_COLLECTION).updateOne(
      { _id: new ObjectId(ticketId) },
      { $set: { agentId: new ObjectId(agentId), status: "In Progress", updatedAt: new Date() } }
    );
  }
}

// Resolve ticket
export async function resolveTicket(ticketId) {
  const db = getDB();
  await db.collection(TICKETS_COLLECTION).updateOne(
    { _id: new ObjectId(ticketId) },
    { $set: { status: "Resolved", resolvedAt: new Date(), updatedAt: new Date() } }
  );
}

// Update breach status (permanent)
export async function markTicketBreached(ticketId, breachType) {
  const db = getDB();
  await db.collection(TICKETS_COLLECTION).updateOne(
    { _id: new ObjectId(ticketId) },
    { $set: { breached: true, breachType } }
  );
}

// Get ticket by ID
export async function getTicketById(ticketId) {
  const db = getDB();
  return db.collection(TICKETS_COLLECTION).findOne({ _id: new ObjectId(ticketId) });
}

// Get all tickets (admin)
export async function getAllTickets() {
  const db = getDB();
  return db.collection(TICKETS_COLLECTION).find({}).toArray();
}
