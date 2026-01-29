import { connectDB } from "./db.js";

async function start() {
  await connectDB();
}

start();
