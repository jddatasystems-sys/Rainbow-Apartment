// src/pages/admin/FinanceDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState("profit_loss"); // profit_loss or year_graph
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Fetch data based on active tab
  const fetchData = async () => {
    setLoading(true);
    try {
      const url =
        activeTab === "profit_loss"
          ? "https://ecology-there-mothers-corporate.trycloudflare.com/api/profit_loss/"
          : "https://ecology-there-mothers-corporate.trycloudflare.com/api/year_graph_page1/";
      const res = await axios.get(url);
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      alert("Failed to fetch data!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(records.length / rowsPerPage);
  const currentData = records.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleEditClick = (record) => {
    setEditing(record);
    setEditForm({ ...record });
  };

  const handleUpdate = async () => {
    try {
      const url =
        activeTab === "profit_loss"
          ? `https://ecology-there-mothers-corporate.trycloudflare.com/api/profit_loss/${editing.pl_id}`
          : `https://ecology-there-mothers-corporate.trycloudflare.com/api/year_graph_page1/${editing.ygp_id}`;

      await axios.put(url, editForm);
      alert("✅ Record updated successfully!");
      setEditing(null);
      fetchData();
    } catch (err) {
      console.error("Error updating record:", err);
      alert("❌ Failed to update record");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading data...
      </div>
    );

  // Determine table headers
  const tableHeaders =
    activeTab === "profit_loss"
      ? [
          "ID",
          "Column Name",
          "Revenue",
          "Cost of Sale",
          "Gross Profit",
          "Other Income",
          "OPEX",
          "EBITDA",
          "Profit Before Tax",
          "Net Profit",
          "Action",
        ]
      : [
          "ID",
          "Year",
          "Revenue",
          "Operating Profit/Loss",
          "EBITDA",
          "Profit After Tax",
          "Action",
        ];

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        Finance Dashboard
      </h1>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setActiveTab("profit_loss")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "profit_loss"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          } flex items-center gap-2`}
        >
          <FaArrowLeft /> Profit & Loss
        </button>
        <button
          onClick={() => setActiveTab("year_graph")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "year_graph"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          } flex items-center gap-2`}
        >
          Year Graph <FaArrowRight />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-xl rounded-2xl overflow-x-auto p-6">
        <table className="min-w-full table-auto text-sm border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white text-left">
              {tableHeaders.map((h) => (
                <th key={h} className="px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan={tableHeaders.length} className="text-center py-6 text-gray-500 italic">
                  No records available
                </td>
              </tr>
            ) : (
              currentData.map((record) => (
                <tr
                  key={activeTab === "profit_loss" ? record.pl_id : record.ygp_id}
                  className="border-b hover:bg-gray-100 transition-all"
                >
                  {activeTab === "profit_loss" ? (
                    <>
                      <td className="px-4 py-3">{record.pl_id}</td>
                      <td className="px-4 py-3 font-semibold">{record.pl_column_name}</td>
                      <td className="px-4 py-3">{record.pl_revenue}</td>
                      <td className="px-4 py-3">{record.pl_cost_of_sale}</td>
                      <td className="px-4 py-3">{record.pl_gross_profit}</td>
                      <td className="px-4 py-3">{record.pl_other_income}</td>
                      <td className="px-4 py-3">{record.pl_opex}</td>
                      <td className="px-4 py-3">{record.pl_ebitda}</td>
                      <td className="px-4 py-3">{record.pl_profit_before_tax}</td>
                      <td className="px-4 py-3">{record.pl_net_profit}</td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3">{record.ygp_id}</td>
                      <td className="px-4 py-3">{record.ygp_year}</td>
                      <td className="px-4 py-3">{record.ygp_revenue}</td>
                      <td className="px-4 py-3">{record.ygp_operating_profitloss}</td>
                      <td className="px-4 py-3">{record.ygp_ebitda}</td>
                      <td className="px-4 py-3">{record.ygp_profit_after_tax}</td>
                    </>
                  )}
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

        {/* Pagination */}
        {records.length > 0 && (
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
            >
              Back
            </button>
            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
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
              Edit {activeTab === "profit_loss" ? "Profit & Loss" : "Year Graph"} Record
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {Object.entries(editForm)
                .filter(([key]) => activeTab === "profit_loss" ? key !== "pl_id" : key !== "ygp_id")
                .map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/_/g, " ")}
                    </label>
                    <input
                      type="text"
                      value={value}
                      onChange={(e) =>
                        setEditForm({ ...editForm, [key]: e.target.value })
                      }
                      className="mt-1 border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-400 outline-none"
                    />
                  </div>
                ))}
            </div>

            <div className="flex justify-end mt-6 gap-4">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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

export default FinanceDashboard;
