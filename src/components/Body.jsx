import React, { useState } from 'react';
import axios from 'axios';
import '../css/body.css';

function Body() {
  const [data, setData] = useState({
    price: "",
    subject: "",
    date: "",
    category: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:8080/api/expenses/add", data);
      alert("Expense added successfully!");
      setData({ price: "", subject: "", date: "", category: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to add expense");
    }
  };

  return (
    <div className="body">
      <div className="outer-box">
        <div className="inner-box">

          <h2 className="title">Add Expense</h2>

          <div className="form">

            <div className="form-group">
              <label>Price</label>
              <input
                name="price"
                type="number"
                placeholder="Enter amount"
                value={data.price}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                name="subject"
                type="text"
                placeholder="Short description"
                value={data.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                name="date"
                type="date"
                value={data.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={data.category}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Other</option>
              </select>
            </div>

            <button className="add-btn" onClick={handleSubmit}>
              Add Expense
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Body;
