import express from "express";
import User from "../models/User.js";
const router = express.Router();

// ✅ Get wallet balance
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ message: "Error fetching wallet" });
  }
});

export default router;
