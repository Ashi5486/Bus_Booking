// src/pages/BookingForm.jsx
import React, { useState } from "react";
import API from "../api";

export default function BookingForm({ selectedBus, onClose }) {
  const userId = localStorage.getItem("userId");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seats, setSeats] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const amount = selectedBus.fare * seats;

      const res = await API.post("/bookings", {
        userId,
        busId: selectedBus._id,
        amount,
        status: "Success",
      });

      if (res.status === 200 || res.status === 201) {
        setMessage("🎉 Booking successful!");
      } else {
        setMessage("⚠️ Something went wrong.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      setMessage("❌ Booking failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center mb-4">🚌 Book Bus</h2>

        <div className="mb-3">
          <p className="text-gray-800">
            <strong>Bus Name:</strong> {selectedBus.name}
          </p>
          <p className="text-gray-800">
            <strong>Route:</strong> {selectedBus.from} → {selectedBus.to}
          </p>
          <p className="text-gray-800">
            <strong>Fare per seat:</strong> ₹{selectedBus.fare}
          </p>
        </div>

        <form onSubmit={handleBooking} className="space-y-3">
          <input
            type="text"
            placeholder="Passenger Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />

          <input
            type="email"
            placeholder="Passenger Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />

          <input
            type="number"
            placeholder="No. of Seats"
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            min="1"
            className="w-full border px-3 py-2 rounded"
          />

          <p className="text-gray-700">
            <strong>Total Fare:</strong> ₹{selectedBus.fare * seats}
          </p>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-3 text-green-600 font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

