import express from "express";
import Booking from "../models/Booking.js";
import Bus from "../models/Bus.js";

const router = express.Router();

// Generate unique booking ID (e.g., BK1001)
const generateBookingId = async () => {
  const count = await Booking.countDocuments();
  return `BK${1001 + count}`;
};

// Create new booking
router.post("/", async (req, res) => {
  try {
    const { userId, busId } = req.body;

    const bus = await Bus.findOne({ busId });
    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    const bookingId = await generateBookingId();
    const newBooking = new Booking({
      userId,
      bookingId,
      busId,
      amount: bus.fare,
      status: "Success",
    });

    await newBooking.save();
    res.status(201).json({
      message: "Booking Successful",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// Get all bookings (Admin)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
