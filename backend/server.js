// // import express from "express";
// // import cors from "cors";
// // import bodyParser from "body-parser";
// // import dotenv from "dotenv";
// // import connectDB from "./config/db.js";

// // import authRoutes from "./routes/authRoutes.js";
// // import busRoutes from "./routes/busRoutes.js";
// // import bookingRoutes from "./routes/bookingRoutes.js";

// // dotenv.config();
// // const app = express();
// // connectDB();

// // app.use(cors());
// // app.use(bodyParser.json());

// // // Routes
// // app.use("/api", authRoutes);
// // app.use("/api/buses", busRoutes);
// // app.use("/api", bookingRoutes);

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import bodyParser from "body-parser";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";
// import busRoutes from "./routes/busRoutes.js";
// import bookingRoutes from "./routes/bookingRoutes.js";


// dotenv.config();
// connectDB();

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use("/api", authRoutes);
// app.use("/api/buses", busRoutes);
// app.use("/api", bookingRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookingRoutes from "./routes/bookingRoutes.js";
import busRoutes from "./routes/busRoutes.js"; // optional if you have bus routes

dotenv.config();
const app = express();
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

// Routes
app.use("/api/bookings", bookingRoutes);
app.use("/api/buses", busRoutes); // optional

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚍 Server running on port ${PORT}`));
