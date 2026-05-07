import React, { useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";

function Sparepart() {
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    price: ""
  });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.quantity || !form.price) return;

    if (editId) {
      setParts(parts.map(p => p.id === editId ? { ...form, id: editId } : p));
      setEditId(null);
    } else {
      setParts([...parts, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", quantity: "", price: "" });
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p.id);
  };

  const handleDelete = (id) => {
    setParts(parts.filter(p => p.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Spare Parts</h1>
      <button
        type="button"
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={() => window.history.back()}
      >
        Back
      </button>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <input
          type="text"
          name="name"
          placeholder="Part name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button className="bg-blue-500 text-white px-4 py-2 flex items-center gap-2">
          <Plus size={16} />
          {editId ? "Update" : "Add Spare Part"}
        </button>
      </form>

      {/* TABLE */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {parts.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.quantity}</td>
              <td className="border p-2">${p.price}</td>
              <td className="border p-2 flex gap-2">
                <button onClick={() => handleEdit(p)}>
                  <Edit size={16} />
                </button>
                <button onClick={() => handleDelete(p.id)}>
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sparepart;