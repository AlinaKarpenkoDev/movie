import { useState, useEffect } from "react";
import "./App.css";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";

const FEATURED_API =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA";
const SEARCH_API =
  "https://api.themoviedb.org/3/search/movie?api_key=17b115ac50dcf2d0db9de3dee5404afa&query=";

export default function Home({ toggleFavorite, favorites }) {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [genre, setGenre] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    if (genre === "") {
      fetch(FEATURED_API + "&page=" + page)
        .then((res) => res.json())
        .then((data) => {
          setMovies(data.results);
          setIsLoading(false);
        });
    } else {
      setIsLoading(true);
      fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=17b115ac50dcf2d0db9de3dee5404afa&with_genres=${genre}&page=${page}`
      )
        .then((res) => res.json())
        .then((data) => {
          setMovies(data.results);
          setIsLoading(false);
        });
    }
  }, [page, genre]);

  useEffect(() => {
    const cleanTerm = searchTerm.trim();

    if (cleanTerm === "") {
      fetch(FEATURED_API)
        .then((res) => res.json())
        .then((data) => setMovies(data.results));
      return; // Зупиняємо функцію, далі йти не треба
    }

    const delayDebounceFn = setTimeout(() => {
      fetch(SEARCH_API + cleanTerm)
        .then((res) => res.json())
        .then((data) => {
          setMovies(data.results);
        });
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="App">
      <h2>🎬 Моя Кінобаза</h2>
      {isLoading ? (
        <h2>Завантаження... ⏳</h2>
      ) : (
        <div>
          <header className="header">
            <input
              className="searchInput"
              type="text"
              placeholder="введіть фільм..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            ></input>
          </header>

          <div className="genreBtn">
            <button
              className={genre === "" ? "active" : ""}
              onClick={() => setGenre("")}
            >
              Популярні
            </button>

            <button
              className={genre === "28" ? "active" : ""}
              onClick={() => setGenre("28")}
            >
              Бойовики
            </button>
            <button
              className={genre === "35" ? "active" : ""}
              onClick={() => setGenre("35")}
            >
              Комедія
            </button>
            <button
              className={genre === "27" ? "active" : ""}
              onClick={() => setGenre("27")}
            >
              Жахи
            </button>
            <Link to="/favorites" className="fav-link-menu">
              <button>Улюблені ❤️ ({favorites.length})</button>
            </Link>
          </div>
          <div className="movie-container">
            {movies.length > 0 ? (
              movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  toggleFavorite={toggleFavorite}
                  favorites={favorites}
                ></MovieCard>
              ))
            ) : (
              <p>На жаль, фільмів не знайдено 🕵️‍♀️</p>
            )}
          </div>

          <div className="pagination">
            <button onClick={() => setPage(page - 1)} disabled={page === 1}>
              ⬅ Назад
            </button>
            <span className="page-number">Сторінка {page}</span>
            <button onClick={() => setPage(page + 1)}>Наступна ➡</button>
          </div>
        </div>
      )}
    </div>
  );
}
