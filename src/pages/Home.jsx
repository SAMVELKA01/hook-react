import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovie from "../components/AddMovie";
import { useState } from "react";

function Home({ movies, addMovie }) {
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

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

export default Home;