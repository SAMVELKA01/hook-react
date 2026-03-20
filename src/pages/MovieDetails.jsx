import { useParams, useNavigate } from "react-router-dom";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2>Film non trouvé</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>

      <img src={movie.posterURL} alt={movie.title} width="300px" />

      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>

      <h2>Bande-annonce 🎥</h2>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="YouTube video"
        allowFullScreen
      ></iframe>

      <br /><br />

      <button onClick={() => navigate("/")}>
        🔙 Retour
      </button>
    </div>
  );
}

export default MovieDetails;