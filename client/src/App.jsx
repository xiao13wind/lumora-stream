import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import { requests } from "./api";
import "./components/Modal.css";
import { markAsWatched, getContinueWatching } from "./api";

function App() {
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [continueList, setContinueList] = useState([]);
  const refreshContinue = () => {
  setContinueList(getContinueWatching());
};

  useEffect(() => {
  setContinueList(getContinueWatching());
}, []);

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
     <Hero
  setSelectedMovie={setSelectedMovie}
  setContinueList={setContinueList}
/>

     <MovieRow
  title="Continue Watching"
  customData={continueList}
  setSelectedMovie={setSelectedMovie}
  setContinueList={setContinueList}
/>

      <MovieRow
        title="Trending Now"
        fetchUrl={requests.trending}
        search={search}
        setSelectedMovie={setSelectedMovie}
        setContinueList={setContinueList}
      />

      <MovieRow
        title="Netflix Originals"
        fetchUrl={requests.netflixOriginals}
        search={search}
        setSelectedMovie={setSelectedMovie}
        setContinueList={setContinueList}
      />

      <MovieRow
        title="Action Movies"
        fetchUrl={requests.actionMovies}
        search={search}
        setSelectedMovie={setSelectedMovie}
        setContinueList={setContinueList}
      />

      <MovieRow
        title="Comedy Movies"
        fetchUrl={requests.comedyMovies}
        search={search}
        setSelectedMovie={setSelectedMovie}
        setContinueList={setContinueList}
      />

      {/* MODAL */}
      {selectedMovie && (
  <div
    className="modal"
    onClick={() => setSelectedMovie(null)}
  >
    <div
      className="modal-content-simple"
      onClick={(e) => e.stopPropagation()}
    >{trailerKey && (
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
      zIndex: 99999,
      animation: "fadeBg 0.25s ease"
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: "90%",
        maxWidth: "900px",
        aspectRatio: "16/9",
        background: "#000",
        borderRadius: "10px",
        overflow: "hidden",
        animation: "zoomInTrailer 0.25s ease"
      }}
    >
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
        title="Trailer"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  </div>
)}

      {/* POSTER CENTER */}
      <div className="modal-layout">

  {/* LEFT SIDE */}
  <div className="modal-left">
    <img
      className="modal-img"
      src={`https://image.tmdb.org/t/p/w300${selectedMovie.poster_path}`}
      alt={selectedMovie.title || selectedMovie.name}
    />
  </div>

  {/* RIGHT SIDE */}
  <div className="modal-right">

    <h2>{selectedMovie.title || selectedMovie.name}</h2>

    <p>⭐ {selectedMovie.vote_average}</p>

    <p className="movie-overview">
      {selectedMovie.overview}
    </p>

    <div className="modal-buttons-simple">

      <button
  className="play-btn"
  onClick={async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${selectedMovie.id}/videos?api_key=45e53033c861b1d4ec42c2c69ff364af`
      );

      const data = await res.json();

      const trailer = data.results?.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
      );

      if (trailer) {
        setTrailerKey(trailer.key);

        markAsWatched(selectedMovie);
setContinueList(getContinueWatching());
      } else {
        alert("No trailer found");
      }
    } catch (error) {
      console.error(error);
    }
  }}
>
  ▶ Play
</button>

      <button
        className="close-btn"
        onClick={() => setSelectedMovie(null)}
      >
        Close
      </button>

    </div>

  </div>

</div>

    </div>
  </div>
)}
    </>
  );
}

export default App;