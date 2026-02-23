// src/pages/ChartYearWiseDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTimes } from "react-icons/fa";

const API_BASE_URL = "https://ecology-there-mothers-corporate.trycloudflare.com/api";

const ChartYearWiseDashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [viewRight, setViewRight] = useState(false); // toggle view

  const endpoint = viewRight ? "chart_year_wise_right" : "chart_year_wise";

  // --- Fetch Data ---
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/${endpoint}`);
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      alert(`❌ Failed to fetch ${viewRight ? "right table" : "chart year wise"} data!`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [viewRight]); // refetch when view toggles

  // --- Edit Handlers ---
  const handleEditClick = (record) => {
    setEditing(record);
    setEditForm({ ...record });
  };

  const handleUpdate = async () => {
    if (!editing) return;

    const idKey = viewRight ? "right_id" : "chart_id";
    const id = editing[idKey];
    if (!id) return alert("Invalid record ID!");

    try {
      const { [idKey]: _, ...payload } = editForm; // remove ID from payload
      await axios.put(`${API_BASE_URL}/${endpoint}/${id}`, payload);
      alert("✅ Record updated successfully!");
      setEditing(null);
      fetchData();
    } catch (err) {
      console.error("Error updating record:", err);
      alert(`❌ Failed to update record: ${err.response?.data?.message || "Server error"}`);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading {viewRight ? "Right Table" : "Chart Year Wise"} Data...
      </div>
    );

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Chart Year Wise Dashboard
      </h1>

      {/* Toggle Buttons */}
      <div className="flex justify-center mb-6 gap-4">
        <button
          onClick={() => setViewRight(false)}
          className={`px-6 py-2 rounded-lg ${!viewRight ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          Left Table
        </button>
        <button
          onClick={() => setViewRight(true)}
          className={`px-6 py-2 rounded-lg ${viewRight ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          Right Table
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-xl rounded-2xl overflow-x-auto p-6">
        <table className="min-w-full table-auto text-sm border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white text-left">
              {records[0] &&
                Object.keys(records[0]).map((key) => (
                  <th key={key} className="px-4 py-3 capitalize">
                    {key.replace(/_/g, " ")}
                  </th>
                ))}
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td
                  colSpan={records[0] ? Object.keys(records[0]).length + 1 : 1}
                  className="text-center py-6 text-gray-500 italic"
                >
                  No records available
                </td>
              </tr>
            ) : (
              records.map((record) => {
                const idKey = viewRight ? "right_id" : "chart_id";
                return (
                  <tr key={record[idKey]} className="border-b hover:bg-gray-100 transition-all">
                    {Object.entries(record).map(([key, value]) => (
                      <td key={key} className="px-4 py-3">
                        {value}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleEditClick(record)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaEdit />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          onClick={() => setEditing(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FaTimes size={20} />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-blue-600">
              Edit Record (ID: {viewRight ? editing.right_id : editing.chart_id})
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {Object.entries(editForm)
                .filter(([key]) => key !== (viewRight ? "right_id" : "chart_id"))
                .map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/_/g, " ")}
                    </label>
                    <input
                      type={typeof value === "number" ? "number" : "text"}
                      value={value || ""}
                      onChange={(e) => {
                        const val = typeof value === "number" ? Number(e.target.value) : e.target.value;
                        setEditForm({ ...editForm, [key]: val });
                      }}
                      className="mt-1 border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                  </div>
                ))}
            </div>

            <div className="flex justify-end mt-6 gap-4">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartYearWiseDashboard;
