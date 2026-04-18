import { getDB } from "../db.js";

const SLA_COLLECTION = "sla_rules";

// Set SLA rule for a priority
export async function setSlaRule(priority, responseLimit, resolutionLimit) {
  const db = getDB();
  await db.collection(SLA_COLLECTION).updateOne(
    { priority },
    { $set: { responseLimit, resolutionLimit } },
    { upsert: true }
  );
}

// Get SLA rule for a priority
export async function getSlaRule(priority) {
  const db = getDB();
  return db.collection(SLA_COLLECTION).findOne({ priority });
}

// Get all SLA rules
export async function getAllSlaRules() {
  const db = getDB();
  return db.collection(SLA_COLLECTION).find({}).toArray();
}
