import MovieCard from "./MovieCard";

export default function Favorites({ favorites, toggleFavorite }) {
  return (
    <div className="favorites-page">
      <h1 className="title" style={{ textAlign: "center", margin: "20px 0" }}>
        Моя колекція ❤️
      </h1>

      <div className="movie-container">
        {favorites.length > 0 ? (
          favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          ))
        ) : (
          <h2
            className="no-results"
            style={{ textAlign: "center", width: "100%" }}
          >
            Тут поки порожньо. Додайте свої перші улюблені фільми! 🍿
          </h2>
        )}
      </div>
    </div>
  );
}
