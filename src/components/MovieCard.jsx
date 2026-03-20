import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
      
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.posterURL} alt={movie.title} width="100%" />
        <h3>{movie.title}</h3>
      </Link>

      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>
    </div>
  );
}

export default MovieCard;