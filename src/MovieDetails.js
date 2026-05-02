import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MovieCard from "./MovieCard";

const IMG_API = "https://image.tmdb.org/t/p/w1280";

export default function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similarFilms, setSimilarFilms] = useState([]);
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        document.title = data.title;
      });

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => setCast(data.cast.slice(0, 5)));
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/similar?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => setSimilarFilms(data.results.slice(0, 5)));
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => {
        const officialTrailer = data.results.find(
          (vid) => vid.type === "Trailer"
        );
        if (officialTrailer) {
          setTrailer(officialTrailer.key);
        }
      });
    return () => {
      document.title = "Моя Кінобаза";
    };
  }, [id]);

  if (!movie) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Завантаження секретних матеріалів... ⏳
      </h2>
    );
  }

  return (
    <div className="movie-details-page">
      <Link to="/" className="back-button">
        ⬅ Назад до списку
      </Link>

      <div className="details-container">
        <img
          src={IMG_API + movie.poster_path}
          alt={movie.title}
          className="details-poster"
        />

        <div className="details-info">
          <h1>{movie.title}</h1>
          <span className="details-rating">
            ⭐ Оцінка: {movie.vote_average.toFixed(1)}
          </span>

          <p className="details-overview">{movie.overview}</p>

          <div className="details-extra">
            <p>
              <strong>📅 Дата виходу:</strong> {movie.release_date}
            </p>
            <p>
              <strong>⏱ Тривалість:</strong> {movie.runtime} хв
            </p>
            <p>
              <strong>Головні актори:</strong>{" "}
              {cast.map((actor) => (
                <Link
                  className="actor-link"
                  key={actor.id}
                  to={`/actor/${actor.id}`}
                >
                  {" "}
                  {actor.name}
                </Link>
              ))}
            </p>
          </div>
          <br />
          <div>
            {trailer && (
              <iframe
                title="YouTube video trailer"
                width="480"
                height="280"
                src={"https://www.youtube.com/embed/" + trailer}
              ></iframe>
            )}
          </div>
        </div>
      </div>
      <div className="similar-movies-section" style={{ marginTop: "50px" }}>
        <h2>Схожі фільми:</h2>
        <div className="movie-container">
          {similarFilms.map((film) => (
            <MovieCard key={film.id} movie={film} />
          ))}
        </div>
      </div>
    </div>
  );
}
