// import Booking from "../models/Booking.js";
// import Bus from "../models/Bus.js";
// import User from "../models/User.js";

// // Create a booking
// export const createBooking = async (req, res) => {
//   const { userId, busId, seats } = req.body;

//   try {
//     const bus = await Bus.findById(busId);
//     const user = await User.findById(userId);

//     if (!bus || !user) return res.status(404).json({ message: "Bus or User not found" });

//     const totalFare = seats * bus.fare;
//     if (user.walletBalance < totalFare)
//       return res.status(400).json({ message: "Insufficient wallet balance" });

//     // Deduct wallet balance
//     user.walletBalance -= totalFare;
//     await user.save();

//     const booking = await Booking.create({ userId, busId, seats, totalFare });
//     res.status(201).json({ message: "Booking successful", booking });
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };
