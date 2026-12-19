import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { apiRequest } from './api';
import './App.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/">Movie Catalog</Link>
      {user ? (
        <>
          <span>{user.name} ({user.role})</span>
          <button type="button" onClick={onLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
      <Link to="/about">About</Link>
    </nav>
  );
}

function MainPage({ movies, loading, error }) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('title');

  const filteredMovies = movies
    .filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.title.localeCompare(b.title);
    });

  if (loading) return <div className="container"><p>Loading movies...</p></div>;
  if (error) return <div className="container"><p>Error: {error}</p></div>;

  return (
    <div className="container">
      <h2>Movie Catalog (Total: {filteredMovies.length})</h2>

      <div className="controls-bar">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select onChange={(e) => setSortBy(e.target.value)} className="sort-select">
          <option value="title">Sort by Title</option>
          <option value="rating">Sort by Highest Rating</option>
        </select>
      </div>

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <div key={movie._id || movie.id} className="movie-card">
            <h3>{movie.title}</h3>
            <p><strong>Category:</strong> {movie.category}</p>
            <p><strong>Rating:</strong> ★ {movie.rating}</p>
            <p><strong>Year:</strong> {movie.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoginPage({ onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      onAuthSuccess(data.user);
      navigate('/');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="form-container">
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

function RegisterPage({ onAuthSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      onAuthSuccess(data.user);
      navigate('/');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="form-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

function AboutPage() {
  return (
    <div className="container">
      <h2>About Application</h2>
      <p style={{ marginTop: '10px' }}>
        This application is a prototype React Single-Page Application designed to manage and display movie
      </p>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const movieList = await apiRequest('/movies');
        setMovies(movieList);
      } catch (err) {
        setError(err.message);
      }

      try {
        const me = await apiRequest('/auth/me');
        setUser(me.user || null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);
  async function handleLogout() {
  await apiRequest('/auth/logout', { method: 'POST' });
  setUser(null);
}

  return (
    <Router>
      <div>
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={<MainPage movies={movies} loading={loading} error={error} />}
          />
          <Route path="/login" element={<LoginPage onAuthSuccess={setUser} />} />
          <Route path="/register" element={<RegisterPage onAuthSuccess={setUser} />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Router>
  );
}