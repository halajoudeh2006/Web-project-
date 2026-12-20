// src/api.js
const BASE_URL = import.meta.env.VITE_API_URL || "https://movieverse-zqsw.onrender.com";
const RESOURCE = "movies";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const error = new Error(data?.message || "Something went wrong");
    error.status = res.status;
    throw error;
  }
  return data;
}

export const getMovies = () => request(`/api/${RESOURCE}`);
export const getMovie = (id) => request(`/api/${RESOURCE}/${id}`);
export const createMovie = (movie) =>
  request(`/api/${RESOURCE}`, { method: "POST", body: JSON.stringify(movie) });
export const updateMovie = (id, movie) =>
  request(`/api/${RESOURCE}/${id}`, { method: "PUT", body: JSON.stringify(movie) });
export const deleteMovie = (id) =>
  request(`/api/${RESOURCE}/${id}`, { method: "DELETE" });

export const registerUser = (user) =>
  request("/api/auth/register", { method: "POST", body: JSON.stringify(user) });
export const loginUser = (credentials) =>
  request("/api/auth/login", { method: "POST", body: JSON.stringify(credentials) });
export const logoutUser = () => request("/api/auth/logout", { method: "POST" });
export const getMe = () => request("/api/auth/me");