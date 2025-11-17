import React from "react";
import "../css/nav.css";

function Nav() {
  return (
    <header className="nav-container">
      <h1 className="logo">Pocket Tracker</h1>

      <nav>
        <ul className="nav-links">
          <li><a href="#expenses-body">Add Expenses</a></li>
          <li><a href="#">See Report</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Nav;
