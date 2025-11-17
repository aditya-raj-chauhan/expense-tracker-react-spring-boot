import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../css/expenses.css";

function Expenses() {

  const [data, setData] = useState([]);
  const ref = useRef(null);

  const fetchExpenses = () => {
    axios
      .get("http://localhost:8080/api/expenses")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchExpenses(); // initial fetch

    // ---- Lightest auto reload: when section comes into view ----
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchExpenses();      
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="expenses-body" ref={ref} id="expenses-body">
      <h2 className="expense-title">Expenses</h2>

      <div className="expenses-list">
        {data.map((item, index) => (
          <div className="expense-card" key={index}>
            
            <div className="expense-top">
              <h3 className="price">₹{item.price}</h3>
              <span className="category-tag">{item.category}</span>
            </div>

            <p className="subject">{item.subject}</p>
            <p className="date">Date: {item.date}</p>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Expenses;
