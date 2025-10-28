import express from "express";
import Bus from "../models/Bus.js";
const router = express.Router();

// ✅ Get all buses
router.get("/", async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching buses" });
  }
});

// ✅ Get single bus by ID
router.get("/:id", async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ message: "Bus not found" });
    res.json(bus);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bus" });
  }
});

export default router;
