import React, { useState } from "react";

function Stockin() {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    quantity: "",
    supplier: "",
    date: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let err = {};

    if (!formData.itemName) err.itemName = "Item name required";
    if (!formData.category) err.category = "Category required";
    if (!formData.quantity) err.quantity = "Quantity required";
    if (!formData.supplier) err.supplier = "Supplier required";
    if (!formData.date) err.date = "Date required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log(formData);

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setFormData({
        itemName: "",
        category: "",
        quantity: "",
        supplier: "",
        date: ""
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-xl font-bold mb-4 text-center">
          Stock In
        </h2>
        <button
          type="button"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 mb-3"
          onClick={() => window.history.back()}
        >
          Back
        </button>
        {success && (
          <p className="text-green-600 text-center mb-3">
            Stock added successfully
          </p>
        )}

        <input
          type="text"
          name="itemName"
          placeholder="Item name"
          value={formData.itemName}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.itemName && <p className="text-red-500 text-sm">{errors.itemName}</p>}

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.quantity && <p className="text-red-500 text-sm">{errors.quantity}</p>}

        <input
          type="text"
          name="supplier"
          placeholder="Supplier"
          value={formData.supplier}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.supplier && <p className="text-red-500 text-sm">{errors.supplier}</p>}

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Add Stock
        </button>
      </form>
    </div>
  );
}

export default Stockin;