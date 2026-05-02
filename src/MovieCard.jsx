import { Link } from "react-router-dom";

const IMG_API = "https://image.tmdb.org/t/p/w500";
export default function MovieCard({ movie, toggleFavorite, favorites = [] }) {
  const setVoteColor = (vote) => {
    if (vote >= 8) {
      return "green";
    } else if (vote >= 6) {
      return "orange";
    } else {
      return "red";
    }
  };

  const isFavorite = favorites.find((fav) => fav.id === movie.id);

  return (
    <div className="movie-card">
      <button
        className={`fav-btn ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.preventDefault();
          if (toggleFavorite) toggleFavorite(movie);
        }}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <Link
        to={`/movie/${movie.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={IMG_API + movie.poster_path} alt={movie.title} />

        <div className="movie-info">
          <h3>{movie.title}</h3>
          <span
            className={`tag ${setVoteColor(movie.vote_average.toFixed(1))}`}
          >
            {movie.vote_average.toFixed(1)}
          </span>
        </div>

        <div className="movie-overview">
          {movie.overview ? (
            <>
              <h2>Опис:</h2>
              <p>{movie.overview}</p>
            </>
          ) : (
            <h2>{movie.title}</h2>
          )}
        </div>
      </Link>
    </div>
  );
}
