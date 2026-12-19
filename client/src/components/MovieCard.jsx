export default function MovieCard({ movie, canModify, onEdit, onDelete }) {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>
      <p>Category: {movie.category}</p>
      <p>Rating: ⭐ {movie.rating}</p>
      <p>Year: {movie.year}</p>

      {canModify && (
        <div className="card-actions">
          <button type="button" className="btn-secondary" onClick={() => onEdit(movie)}>
            Edit
          </button>
          <button type="button" className="btn-danger" onClick={() => onDelete(movie)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}