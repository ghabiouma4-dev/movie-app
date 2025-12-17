// src/MovieList.js
import React from "react";
import MovieCard from "./movie_card";
import "./App.css";


const MovieList = ({ movies }) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {movies.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
