import { useState } from "react";

const emptyValues = { title: "", category: "", rating: "", year: "" };

export default function MovieForm({ initial, onSubmit, onCancel, submitLabel }) {
  const [values, setValues] = useState(initial || emptyValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const rating = Number(values.rating);
    const year = Number(values.year);

    if (!values.title.trim() || !values.category.trim()) {
      return setError("Title and category are required.");
    }
    if (values.rating === "" || Number.isNaN(rating) || rating < 0 || rating > 10) {
      return setError("Rating must be a number between 0 and 10.");
    }
    if (!Number.isInteger(year) || year < 1888 || year > new Date().getFullYear() + 5) {
      return setError("Please enter a valid year.");
    }

    setSaving(true);
    setError("");
    try {
      await onSubmit({
        title: values.title.trim(),
        category: values.category.trim(),
        rating,
        year,
      });
      if (!initial) setValues(emptyValues);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <label htmlFor="movie-title">Title</label>
      <input
        id="movie-title"
        name="title"
        placeholder="Title"
        value={values.title}
        onChange={handleChange}
      />

      <label htmlFor="movie-category">Category</label>
      <input
        id="movie-category"
        name="category"
        placeholder="Category"
        value={values.category}
        onChange={handleChange}
      />

      <label htmlFor="movie-rating">Rating</label>
      <input
        id="movie-rating"
        name="rating"
        type="number"
        step="0.1"
        min="0"
        max="10"
        placeholder="Rating (0-10)"
        value={values.rating}
        onChange={handleChange}
      />

      <label htmlFor="movie-year">Year</label>
      <input
        id="movie-year"
        name="year"
        type="number"
        placeholder="Year"
        value={values.year}
        onChange={handleChange}
      />

      {error && <p className="error-message">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>

      {onCancel && (
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
