export default function Filters({ search, sortBy, onSearchChange, onSortChange, onReset }) {
  return (
    <div className="movie-controls">
      <label htmlFor="search">Search</label>
      <input
        id="search"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <label htmlFor="sort">Sort</label>
      <select id="sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
        <option value="title">Sort by Title</option>
        <option value="rating">Sort by Highest Rating</option>
      </select>

      <button type="button" className="reset-btn" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
