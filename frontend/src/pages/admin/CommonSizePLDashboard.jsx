import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const API_BASE_URL = "https://ecology-there-mothers-corporate.trycloudflare.com/api";

const CommonSizeDashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [activeEndpoint, setActiveEndpoint] = useState("common_size_pl"); // default
  const [title, setTitle] = useState("Common Size PL Dashboard");

  // --- Fetch Data ---
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/${activeEndpoint}`);
      setRecords(res.data);
      setTitle(
        activeEndpoint === "common_size_pl"
          ? "Common Size PL Dashboard"
          : "Common Size Financial Dashboard"
      );
    } catch (err) {
      console.error(`Error fetching ${activeEndpoint} data:`, err);
      alert(`❌ Failed to fetch ${activeEndpoint} data!`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeEndpoint]);

  // --- Edit Handlers ---
  const handleEditClick = (record) => {
    setEditing(record);
    setEditForm({ ...record });
  };

  const handleUpdate = async () => {
    if (!editing) return;
    const id = editing.csp_id || editing.csf_id; // handle both PL & Financial IDs
    if (!id) return alert("Invalid record ID!");

    try {
      // Remove ID before sending
      const payload = { ...editForm };
      delete payload.csp_id;
      delete payload.csf_id;

      await axios.put(`${API_BASE_URL}/${activeEndpoint}/${id}`, payload);
      alert("✅ Record updated successfully!");
      setEditing(null);
      fetchData();
    } catch (err) {
      console.error("Error updating record:", err);
      alert(
        `❌ Failed to update record: ${
          err.response?.data?.message || "Server error"
        }`
      );
    }
  };

  // --- Loading State ---
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading {title}...
      </div>
    );

  // --- Table Render ---
  return (
    <div className="p-8 min-h-screen bg-gray-50 relative">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-600">
        {title}
      </h1>

      {/* --- Navigation Buttons under title --- */}
      <div className="flex justify-center gap-8 mb-8">
        <button
          onClick={() => setActiveEndpoint("common_size_pl")}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg shadow-md transition ${
            activeEndpoint === "common_size_pl"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          <FaChevronLeft /> Common Size PL
        </button>

        <button
          onClick={() => setActiveEndpoint("common_size_financial")}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg shadow-md transition ${
            activeEndpoint === "common_size_financial"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Common Size Financial <FaChevronRight />
        </button>
      </div>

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
              records.map((record) => (
                <tr
                  key={record.csp_id || record.csf_id}
                  className="border-b hover:bg-gray-100 transition-all"
                >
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
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* --- Edit Modal --- */}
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
              Edit Record (
              {editing.csp_id
                ? `PL ID: ${editing.csp_id}`
                : `Financial ID: ${editing.csf_id}`}
              )
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {Object.entries(editForm)
                .filter(([key]) => key !== "csp_id" && key !== "csf_id")
                .map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/_/g, " ")}
                    </label>
                    <input
                      type={typeof value === "number" ? "number" : "text"}
                      value={value || ""}
                      onChange={(e) => {
                        const val =
                          typeof value === "number"
                            ? Number(e.target.value)
                            : e.target.value;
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

export default CommonSizeDashboard;
