// src/pages/BookingHistory.jsx
import React, { useEffect, useState } from "react";
import API from "../api";

export default function BookingHistory() {
  const userId = localStorage.getItem("userId");
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    if (!userId) return;

    API.get(`/bookings/${userId}`)
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Booking history error:", err));
  }, [userId]);

  const filtered = filter === "All"
    ? bookings
    : bookings.filter((b) => b.status === filter);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📜 Booking History</h1>

      {/* Filter */}
      <div className="flex justify-center mb-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="All">All</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2 border">Booking ID</th>
              <th className="px-4 py-2 border">Bus Name</th>
              <th className="px-4 py-2 border">Amount</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((b) => (
              <tr key={b._id} className="text-center">
                <td className="px-4 py-2 border">{b.bookingId}</td>
                <td className="px-4 py-2 border">{b.busName}</td>
                <td className="px-4 py-2 border">₹{b.amount}</td>
                <td
                  className={`px-4 py-2 border font-semibold ${
                    b.status === "Confirmed" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {b.status}
                </td>
                <td className="px-4 py-2 border">
                  {new Date(b.date).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded ${
                page === i + 1 ? "bg-blue-600 text-white" : "bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
