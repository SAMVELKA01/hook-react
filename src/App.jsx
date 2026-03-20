import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un film sur les rêves",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 5,
    },
    {
      title: "Avengers",
      description: "Super héros Marvel",
      posterURL: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
      rating: 4,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  // Ajouter un film
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Filtrer les films
  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      movie.rating >= searchRating
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie App</h1>

      <Filter
        setSearchTitle={setSearchTitle}
        setSearchRating={setSearchRating}
      />

      <AddMovie addMovie={addMovie} />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;