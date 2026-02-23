// FinanceDashboard.js

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTimes } from "react-icons/fa";

const API_BASE_URL = "https://ecology-there-mothers-corporate.trycloudflare.com/api";

const FinanceDashboard = () => {
  const [activeTab, setActiveTab] = useState("page2");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 7;

  // --- Fetch Data ---
  const fetchData = async () => {
    setLoading(true);
    try {
      let url = "";
      if (activeTab === "asstes") url = `${API_BASE_URL}/asstes`;
      else if (activeTab === "equity") url = `${API_BASE_URL}/equity_liabilities`;
      else if (activeTab === "page2") url = `${API_BASE_URL}/page2_right`;

      const res = await axios.get(url);
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      alert(`Failed to fetch ${activeTab} data!`);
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

  // --- Edit Handlers ---
  const handleEditClick = (record) => {
    setEditing(record);
    setEditForm({ ...record });
  };

  const handleUpdate = async () => {
    if (!editing) return;

    try {
      let url = "";
      let payload = {};

      if (activeTab === "asstes") {
        const id = editing.asstes_id;
        url = `${API_BASE_URL}/asstes/${id}`;
        const { asstes_id, ...assetPayload } = editForm;
        payload = assetPayload;
      } else if (activeTab === "equity") {
        const id = editing.el_id;
        url = `${API_BASE_URL}/equity_liabilities/${id}`;
        const { el_id, ...equityPayload } = editForm;
        payload = equityPayload;
      } else if (activeTab === "page2") {
        const id = editing.pr_id;
        if (!id || !editForm.pr_name || editForm.pr_value === undefined || editForm.pr_value === null) {
          alert("Please fill both Name and Value fields before updating!");
          return;
        }
        url = `${API_BASE_URL}/page2_right/${id}`;
        payload = {
          pr_name: editForm.pr_name,
          pr_value: Number(editForm.pr_value),
        };
      }

      await axios.put(url, payload);
      alert("✅ Record updated successfully!");
      setEditing(null);
      fetchData();
    } catch (err) {
      console.error("Error updating record:", err);
      alert(`❌ Failed to update record: ${err.response?.data?.message || 'Server error'}`);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading {activeTab === "asstes" ? "Assets" : activeTab === "equity" ? "Equity & Liabilities" : "Page2 Right"}...
      </div>
    );

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Finance Dashboard
      </h1>

      {/* Tabs */}
      <div className="flex justify-center mb-6 gap-4">
        <button
          onClick={() => setActiveTab("asstes")}
          className={`px-6 py-2 rounded-lg font-medium ${activeTab === "asstes" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
        >
          Assets
        </button>
        <button
          onClick={() => setActiveTab("equity")}
          className={`px-6 py-2 rounded-lg font-medium ${activeTab === "equity" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
        >
          Equity & Liabilities
        </button>
        <button
          onClick={() => setActiveTab("page2")}
          className={`px-6 py-2 rounded-lg font-medium ${activeTab === "page2" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
        >
          Page2 Right
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-xl rounded-2xl overflow-x-auto p-6">
        <table className="min-w-full table-auto text-sm border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white text-left">
              {activeTab === "asstes" && (
                <>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Property</th>
                  <th className="px-4 py-3">Receivable</th>
                  <th className="px-4 py-3">NC</th>
                  <th className="px-4 py-3">Trade</th>
                  <th className="px-4 py-3">Inventory</th>
                  <th className="px-4 py-3">Cash</th>
                </>
              )}
              {activeTab === "equity" && (
                <>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Revaluation</th>
                  <th className="px-4 py-3">Capital</th>
                  <th className="px-4 py-3">Earnings</th>
                  <th className="px-4 py-3">Short Debit</th>
                  <th className="px-4 py-3">Long Debit</th>
                  <th className="px-4 py-3">NC</th>
                  <th className="px-4 py-3">Trade</th>
                  <th className="px-4 py-3">Liabilities</th>
                </>
              )}
              {activeTab === "page2" && (
                <>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Value</th>
                </>
              )}
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan={activeTab === "asstes" ? 9 : activeTab === "equity" ? 11 : 4} className="text-center py-6 text-gray-500 italic">
                  No records available
                </td>
              </tr>
            ) : (
              currentData.map((record) => (
                <tr key={record.pr_id || record.asstes_id || record.el_id} className="border-b hover:bg-gray-100 transition-all">
                  {activeTab === "asstes" && (
                    <>
                      <td className="px-4 py-3">{record.asstes_id}</td>
                      <td className="px-4 py-3 font-semibold">{record.asstes_category}</td>
                      <td className="px-4 py-3">{record.asstes_property}</td>
                      <td className="px-4 py-3">{record.asstes_receivable}</td>
                      <td className="px-4 py-3">{record.asstes_nc}</td>
                      <td className="px-4 py-3">{record.asstes_trade}</td>
                      <td className="px-4 py-3">{record.asstes_inventory}</td>
                      <td className="px-4 py-3">{record.asstes_cash}</td>
                    </>
                  )}
                  {activeTab === "equity" && (
                    <>
                      <td className="px-4 py-3">{record.el_id}</td>
                      <td className="px-4 py-3 font-semibold">{record.el_category}</td>
                      <td className="px-4 py-3">{record.el_revaluation}</td>
                      <td className="px-4 py-3">{record.el_capital}</td>
                      <td className="px-4 py-3">{record.el_earnings}</td>
                      <td className="px-4 py-3">{record.el_short_debit}</td>
                      <td className="px-4 py-3">{record.el_long_debit}</td>
                      <td className="px-4 py-3">{record.el_nc}</td>
                      <td className="px-4 py-3">{record.el_trade}</td>
                      <td className="px-4 py-3">{record.el_liabilities}</td>
                    </>
                  )}
                  {activeTab === "page2" && (
                    <>
                      <td className="px-4 py-3">{record.pr_id}</td>
                      <td className="px-4 py-3 font-semibold">{record.pr_name}</td>
                      <td className="px-4 py-3">{record.pr_value}</td>
                    </>
                  )}
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => handleEditClick(record)} className="text-blue-600 hover:text-blue-800">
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
            <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition">Back</button>
            <span className="text-gray-700 font-medium">Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition">Next</button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setEditing(null)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"><FaTimes size={20} /></button>

            <h2 className="text-2xl font-bold mb-6 text-blue-600">
              Edit {activeTab === "asstes" ? "Asset" : activeTab === "equity" ? "Equity & Liabilities" : "Page2 Right"} Record (ID: {editing.pr_id || editing.asstes_id || editing.el_id})
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {Object.entries(editForm)
                .filter(([key]) => activeTab === "asstes" ? key !== "asstes_id" : activeTab === "equity" ? key !== "el_id" : key !== "pr_id")
                .map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">{key.replace(/_/g, " ")}</label>
                    <input
                      type={typeof value === "number" ? "number" : "text"}
                      value={value || ''}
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
              <button onClick={() => setEditing(null)} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">Cancel</button>
              <button onClick={handleUpdate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceDashboard;
