// seedBuses.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Bus from "./models/Bus.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ Missing MONGO_URI in .env file");
  process.exit(1);
}

// ✅ Sample bus data
const buses = [
  { name: "City Express", from: "Indore", to: "Bhopal", fare: 350 },
  { name: "Night Rider", from: "Ujjain", to: "Indore", fare: 150 },
  { name: "Morning Star", from: "Bhopal", to: "Delhi", fare: 700 },
  { name: "Sunrise Travels", from: "Bhopal", to: "Ujjain", fare: 200 },
  { name: "Metro Express", from: "Indore", to: "Delhi", fare: 800 },
];

async function seedBuses() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    // Optional: Clear old data
    await Bus.deleteMany({});
    console.log("🧹 Old buses removed");

    await Bus.insertMany(buses);
    console.log(`✅ ${buses.length} buses added successfully!`);
  } catch (err) {
    console.error("❌ Error seeding buses:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected");
    process.exit(0);
  }
}

seedBuses();
