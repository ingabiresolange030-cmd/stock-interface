import React, { useState } from "react";

function Stockout() {
  const [formData, setFormData] = useState({
    item: "",
    quantity: "",
    reason: "",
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

    if (!formData.item) err.item = "Item required";
    if (!formData.quantity) err.quantity = "Quantity required";
    if (!formData.reason) err.reason = "Reason required";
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
        item: "",
        quantity: "",
        reason: "",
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
          Stock Out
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
            Stock removed successfully
          </p>
        )}

        {/* Item */}
        <input
          type="text"
          name="item"
          placeholder="Item name"
          value={formData.item}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.item && <p className="text-red-500 text-sm">{errors.item}</p>}

        {/* Quantity */}
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.quantity && <p className="text-red-500 text-sm">{errors.quantity}</p>}

        {/* Reason */}
        <input
          type="text"
          name="reason"
          placeholder="Reason"
          value={formData.reason}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />
        {errors.reason && <p className="text-red-500 text-sm">{errors.reason}</p>}

        {/* Date */}
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Remove Stock
        </button>
      </form>
    </div>
  );
}

export default Stockout;