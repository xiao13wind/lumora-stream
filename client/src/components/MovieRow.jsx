import React, { useEffect, useState } from "react";
import "./MovieRow.css";
import {
  markAsWatched,
  getContinueWatching,
  removeFromContinueWatching,
} from "../api";

const MovieRow = ({
  title,
  fetchUrl,
  search = "",
  setSelectedMovie,
  customData,
  setContinueList,
}) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (customData && Array.isArray(customData)) {
      setMovies(customData);
      return;
    }

    if (!fetchUrl) return;

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data?.results || []);
      })
      .catch((err) => console.log(err));
  }, [fetchUrl, customData]);

  const filteredMovies = movies
    .filter((movie) => movie && (movie.title || movie.name))
    .filter((movie) =>
      (movie.title || movie.name || "")
        .toLowerCase()
        .includes((search || "").toLowerCase())
    );

  return (
    <div className="movie-row">
      <h2>{title}</h2>

      <div className="movie-list">
        {filteredMovies.map((movie) => (
  <div
    key={movie.id}
    style={{ position: "relative", display: "inline-block" }}
  >
    <img
      src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
      alt={movie.title || movie.name}
      onClick={() => {
  markAsWatched(movie);
  setSelectedMovie(movie);
}}
      style={{ cursor: "pointer" }}
    />

    {title === "Continue Watching" && (
      <button
        onClick={(e) => {
          e.stopPropagation();
          const updated = removeFromContinueWatching(movie.id);
          setMovies(updated);
        }}
        style={{
          position: "absolute",
          top: "5px",
          right: "5px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "25px",
          height: "25px",
          cursor: "pointer"
        }}
      >
        ✕
      </button>
    )}
  </div>
))}
      </div>
    </div>
  );
};

export default MovieRow;