import { useEffect, useState } from "react";
import { createMovie, deleteMovie, getMovies, updateMovie } from "../api";
import { useAuth } from "../context/AuthContext";
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";
import { movieId } from "../utils";

export default function MainPage() {
  const { user } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("title");

  // جلب الأفلام من الـ API
  const loadMovies = async () => {
    try {
      setMovies(await getMovies());
      setError("");
    } catch (err) {
      setError(err.message || "Could not load movies.");
    }
  };

  useEffect(() => {
    loadMovies().finally(() => setLoading(false));
  }, []);

  // بعد كل عملية بنعيد الجلب عشان تضل الشاشة مطابقة للسيرفر
  const handleCreate = async (movie) => {
    await createMovie(movie);
    await loadMovies();
    setStatus("Movie added successfully.");
  };

  const handleUpdate = async (movie) => {
    await updateMovie(movieId(editing), movie);
    await loadMovies();
    setEditing(null);
    setStatus("Movie updated successfully.");
  };

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;
    try {
      await deleteMovie(movieId(movie));
      await loadMovies();
      setStatus("Movie deleted.");
    } catch (err) {
      setStatus("");
      setError(err.message);
    }
  };

  // Search + Sort
  const filteredMovies = movies
    .filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortBy === "rating" ? b.rating - a.rating : a.title.localeCompare(b.title)
    );

  return (
    <div className="page-container">
      <h2>Movies List (Total: {filteredMovies.length})</h2>

      {user && !editing && (
        <>
          <h3>Add a movie</h3>
          <MovieForm onSubmit={handleCreate} submitLabel="Add movie" />
        </>
      )}

      {editing && (
        <>
          <h3>Edit "{editing.title}"</h3>
          <MovieForm
            key={movieId(editing)}
            initial={{
              title: editing.title,
              category: editing.category,
              rating: editing.rating,
              year: editing.year,
            }}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="Save changes"
          />
        </>
      )}

      {status && <p className="success-message">{status}</p>}

      <div className="movie-controls">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="title">Sort by Title</option>
          <option value="rating">Sort by Highest Rating</option>
        </select>
        <button
  type="button"
  onClick={() => {
    setSearch("");
    setSortBy("title");
  }}
  className="reset-btn"
>
  Reset
</button>
      </div>

      {loading && <p className="status-message">Loading movies...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && filteredMovies.length === 0 && (
        <p className="status-message">
          {movies.length === 0
            ? "No movies yet. Log in and add the first one."
            : "No movies match your search."}
        </p>
      )}

      <MovieList
        movies={filteredMovies}
        user={user}
        onEdit={(movie) => {
          setStatus("");
          setEditing(movie);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDelete={handleDelete}
      />
    </div>
  );
}
