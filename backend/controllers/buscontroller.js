// import Bus from "../models/Bus.js";

// // Get all buses
// export const getBuses = async (req, res) => {
//   try {
//     const buses = await Bus.find();
//     res.json(buses);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Seed sample buses
// export const seedBuses = async (req, res) => {
//   try {
//     await Bus.deleteMany({});
//     await Bus.insertMany([
//       { busId: "BUS123", name: "Express Travels", from: "Delhi", to: "Lucknow", fare: 500 },
//       { busId: "BUS456", name: "Royal Express", from: "Indore", to: "Bhopal", fare: 300 },
//     ]);
//     res.json({ message: "Seeded sample buses" });
//   } catch (error) {
//     res.status(500).json({ message: "Error seeding buses", error });
//   }
// };
