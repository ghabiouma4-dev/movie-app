// src/Filter.js
import React from "react";

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="5"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
};

export default Filter;
