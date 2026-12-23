import MovieCard from "./MovieCard";
import { isOwner, movieId } from "../utils";

export default function MovieList({ movies, user, onEdit, onDelete }) {
  if (!movies || movies.length === 0) {
    return <p className="status-message">No movies to display.</p>;
  }

  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movieId(movie)}
          movie={movie}
          canModify={isOwner(movie, user)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
