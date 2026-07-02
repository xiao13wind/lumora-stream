import React, { useEffect, useState } from "react";
import "./Hero.css";
import { requests } from "../api";
import { markAsWatched, getContinueWatching } from "../api";

const Hero = ({ setSelectedMovie, setContinueList }) => {
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

 useEffect(() => {
  fetch(requests.trending)
    .then((res) => res.json())
    .then((data) => {
      if (!data?.results || data.results.length === 0) return;

      const random =
        data.results[Math.floor(Math.random() * data.results.length)];

      setMovie(random);
    })
    .catch((error) => {
      console.error("Hero API Error:", error);
    });
}, []);

const getTrailer = async (id) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=45e53033c861b1d4ec42c2c69ff364af`
  );

  const data = await res.json();

  return data.results?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube"
  );
};

  if (!movie) return null;

  return (
    <section 
      className="hero"
      style={{
       backgroundImage: movie?.backdrop_path
  ? `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`
  : "none",
      }}
    >
      <div className="hero-content">
        <h2>{movie.title || movie.name || "Featured Movie"}</h2>

<p>
  {movie.overview
    ? movie.overview
    : "Stream unlimited movies, anime & shows on Lumora Stream"}
</p>

        <div className="hero-buttons">
<button
  className="hero-btn play-btn"
  onClick={async () => {
    markAsWatched(movie);
    setContinueList(getContinueWatching());
    const trailer = await getTrailer(movie.id);

    if (trailer) {
      setTrailerKey(trailer.key);
    } else {
      alert("No trailer found");
    }
  }}
>
  Play
</button>

          <button
  className="hero-btn info-btn"
  onClick={() => setSelectedMovie(movie)}
>
  More Info
</button>
        </div>
      </div>
      {trailerKey && (
  <div
    onClick={() => setTrailerKey(null)}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
      animation: "fadeIn 0.3s ease",
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        width: "90%",
        maxWidth: "900px",
        aspectRatio: "16/9",
        background: "#000",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
        transform: "scale(1)",
        animation: "zoomIn 0.3s ease",
      }}
    >
      {/* Close Button */}
      <button
        onClick={() => setTrailerKey(null)}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          border: "none",
          fontSize: "18px",
          width: "35px",
          height: "35px",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 10,
        }}
      >
        ✕
      </button>

      {/* Trailer */}
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
        title="Trailer"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>
    </div>
  </div>
)}
    </section>
  );
};

export default Hero;
