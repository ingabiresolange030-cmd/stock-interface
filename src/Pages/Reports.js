import React, { useState } from "react";

function Reports() {
  const [reportType, setReportType] = useState("inventory");

  const inventory = [
    { name: "Laptop", stock: 50 },
    { name: "Mouse", stock: 120 },
    { name: "Keyboard", stock: 80 }
  ];

  const suppliers = [
    { name: "TechCorp", items: 45 },
    { name: "OfficeSupplies", items: 32 }
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <button
        type="button"
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"

        onClick={() => window.history.back()}
      >
        Back
      </button>

      {/* Header */}
      <h1 className="text-2xl font-bold mb-4">Reports</h1>

      {/* Select Report */}
      <select
        className="p-2 border rounded mb-6"
        value={reportType}
        onChange={(e) => setReportType(e.target.value)}
      >
        <option value="inventory">Inventory</option>
        <option value="suppliers">Suppliers</option>
      </select>

      {/* Inventory Report */}
      {reportType === "inventory" && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Inventory Report</h2>
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Item</th>
                <th className="p-2 border">Stock</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, index) => (
                <tr key={index}>
                  <td className="p-2 border">{item.name}</td>
                  <td className="p-2 border">{item.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Supplier Report */}
      {reportType === "suppliers" && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-3">Supplier Report</h2>
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Supplier</th>
                <th className="p-2 border">Items</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((sup, index) => (
                <tr key={index}>
                  <td className="p-2 border">{sup.name}</td>
                  <td className="p-2 border">{sup.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default Reports;