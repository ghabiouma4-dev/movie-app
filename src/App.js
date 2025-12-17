// src/App.js
import React, { useState } from "react";
import MovieList from "./movie_list";
import Filter from "./filter";
import "./App.css";


function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://image-url.jpg",
      rating: 5,
    },
    {
      title: "Titanic",
      description: "A tragic love story",
      posterURL: "https://image-url2.jpg",
      rating: 4,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  // Add new movie
  const addMovie = () => {
    const newMovie = {
      title: prompt("Movie title"),
      description: prompt("Movie description"),
      posterURL: prompt("Movie poster URL"),
      rating: Number(prompt("Movie rating (0-5)")),
    };
    setMovies([...movies, newMovie]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Movie App</h1>
      <button onClick={addMovie}>Add Movie</button>
      <Filter setTitleFilter={setTitleFilter} setRatingFilter={setRatingFilter} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
