// src/MovieCard.js
import React from "react";
import "./App.css";


const MovieCard = ({ movie }) => {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px", width: "250px" }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%" }} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating}/5</p>
    </div>
  );
};

export default MovieCard;
