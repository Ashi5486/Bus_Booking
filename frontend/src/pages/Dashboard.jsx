// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import BookingForm from "./BookingForm";

export default function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [wallet, setWallet] = useState(0);
  const [buses, setBuses] = useState([]);
  const [stats, setStats] = useState({ totalBookings: 0, totalSpent: 0 });
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [selectedBus, setSelectedBus] = useState(null);

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    // ✅ Fetch wallet balance
    API.get(`/wallet/${userId}`)
      .then((res) => setWallet(res.data.walletBalance || 0))
      .catch((err) => console.error("Wallet fetch error:", err));

    // ✅ Fetch all buses
    API.get("/buses")
      .then((res) => setBuses(res.data))
      .catch((err) => console.error("Bus list error:", err));

    // ✅ Fetch booking stats
    API.get(`/bookings/${userId}`)
      .then((res) => {
        const totalBookings = res.data.length;
        const totalSpent = res.data.reduce((sum, b) => sum + b.amount, 0);
        setStats({ totalBookings, totalSpent });
      })
      .catch((err) => console.error("Stats fetch error:", err));
  }, [userId, navigate]);

  // ✅ Filter logic (by from & to)
  const filteredBuses = buses.filter((b) => {
    const matchFrom = b.from
      .toLowerCase()
      .includes(searchFrom.toLowerCase());
    const matchTo = b.to.toLowerCase().includes(searchTo.toLowerCase());
    return matchFrom && matchTo;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      <h1 className="text-3xl font-bold text-center mb-6">🚌 Dashboard</h1>

      {/* Wallet + Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-xl font-semibold">💰 Wallet Balance</h2>
          <p className="text-green-600 text-2xl font-bold mt-2">₹{wallet}</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-xl font-semibold">📅 Total Bookings</h2>
          <p className="text-blue-600 text-2xl font-bold mt-2">
            {stats.totalBookings}
          </p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-xl font-semibold">💸 Total Spent</h2>
          <p className="text-red-600 text-2xl font-bold mt-2">₹{stats.totalSpent}</p>
        </div>
      </div>

      {/* Search Fields */}
      <div className="mb-6 max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          value={searchFrom}
          onChange={(e) => setSearchFrom(e.target.value)}
          placeholder="From city..."
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          value={searchTo}
          onChange={(e) => setSearchTo(e.target.value)}
          placeholder="To city..."
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {/* Bus List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBuses.length > 0 ? (
          filteredBuses.map((bus) => (
            <div
              key={bus._id}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold mb-2">{bus.name}</h3>
              <p className="text-gray-700">
                Route: {bus.from} → {bus.to}
              </p>
              <p className="text-gray-700">Fare: ₹{bus.fare}</p>
              <button
                onClick={() => setSelectedBus(bus)}
                className="bg-blue-600 text-white px-4 py-2 rounded mt-3 w-full hover:bg-blue-700"
              >
                Book Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No buses found matching your search.
          </p>
        )}
      </div>

      {/* Booking Form Modal */}
      {selectedBus && (
        <BookingForm
          selectedBus={selectedBus}
          onClose={() => setSelectedBus(null)}
        />
      )}
    </div>
  );
}
