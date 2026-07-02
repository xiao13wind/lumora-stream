const API_KEY = "45e53033c861b1d4ec42c2c69ff364af";

export const requests = {
  trending: `https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`,
  netflixOriginals: `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}`,
  actionMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`,
  comedyMovies: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`,
};

// WATCHLIST (My List) helpers

export const getWatchlist = () => {
  return JSON.parse(localStorage.getItem("myList")) || [];
};

export const addToWatchlist = (movie) => {
  const list = getWatchlist();

  // duplicate avoid
  const exists = list.find((item) => item.id === movie.id);
  if (exists) return list;

  const updatedList = [...list, movie];
  localStorage.setItem("myList", JSON.stringify(updatedList));

  return updatedList;
};

export const removeFromWatchlist = (id) => {
  const list = getWatchlist();
  const updatedList = list.filter((item) => item.id !== id);

  localStorage.setItem("myList", JSON.stringify(updatedList));
  return updatedList;
};

export const markAsWatched = (movie) => {
  const list = JSON.parse(localStorage.getItem("continueWatching")) || [];

  const exists = list.find((item) => item.id === movie.id);
  if (exists) return;

  const updated = [movie, ...list].slice(0, 20); // max 20 items
  localStorage.setItem("continueWatching", JSON.stringify(updated));
};

export const getContinueWatching = () => {
  return JSON.parse(localStorage.getItem("continueWatching")) || [];
};

export const removeFromContinueWatching = (id) => {
  const list = JSON.parse(localStorage.getItem("continueWatching")) || [];
  const updated = list.filter((item) => item.id !== id);

  localStorage.setItem("continueWatching", JSON.stringify(updated));
  return updated;
};