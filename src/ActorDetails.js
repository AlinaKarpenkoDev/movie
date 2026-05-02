import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import MovieCard from "./MovieCard";

export default function ActorDetails() {
  const [actor, setActor] = useState(null);
  const [actorMovies, setActorMovies] = useState([]);
  const { id } = useParams();

  const IMG_API = "https://image.tmdb.org/t/p/w1280";

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/person/${id}?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => setActor(data));
    fetch(
      `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=17b115ac50dcf2d0db9de3dee5404afa&language=uk-UA`
    )
      .then((res) => res.json())
      .then((data) => setActorMovies(data.cast));
  }, [id]);

  return (
    <div className="actor-details-page">
      <Link to="/" className="back-button">
        ⬅ Назад до списку
      </Link>
      {actor ? (
        <div>
          <div className="actor-content">
            <img
              src={IMG_API + actor.profile_path}
              alt={actor.name}
              className="details-poster"
            />
            <div className="actor-text">
              <h2>{actor.name}</h2>
              <h3>Біографія:</h3>
              <p>{actor.biography || "На жаль, біографія відсутня."}</p>
            </div>
          </div>
          <h2>Фільми в який знімався актор:</h2>
          <div className="movie-container">
            {actorMovies && actorMovies.length > 0 ? (
              actorMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            ) : (
              <h2>На жаль, інформація про фільми відсутня.</h2>
            )}
          </div>
        </div>
      ) : (
        <h2 className="loading-text">Завантаження досьє... 🕵️‍♂️</h2>
      )}
    </div>
  );
}
