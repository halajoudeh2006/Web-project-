# AI Usage Declaration

We used AI tools (ChatGPT, Gemini, and Claude) during this project—especially for debugging, refactoring, and reviewing implementation details—and all team members reviewed and verified the submitted code.

## 1. CSS and Design
- **What we used it for:** Improving CSS styling for a cleaner, more modern UI.
- **Problem & resolution:** Movie cards overlapped on smaller screens and caused horizontal scrolling on mobile; AI helped fix the grid layout, spacing, and responsiveness.
- **Affected files:**
  - `client/src/App.css`
  - `client/src/index.css`
  - `client/src/components/MovieCard.jsx`
  - `client/src/components/MovieList.jsx`
  - `client/src/components/Navbar.jsx`
  - `client/src/pages/MainPage.jsx`
  - `client/src/pages/AboutPage.jsx`

## 2. Movie Mock Data
- **What we used it for:** Generating the initial list of 30 movie records for Milestone 1.
- **Problem & resolution:** Writing 30 records manually was slow and error-prone; AI generated the initial dataset structure.
- **Affected files:**
  - `client/src/moviesData.js` (superseded by live API data in Milestone 2)

## 3. JavaScript Search and Sort
- **What we used it for:** Debugging combined search and sort behavior.
- **Problem & resolution:** Sorting previously reset the search filter; AI helped combine filtering and sorting reliably in React state.
- **Affected files:**
  - `client/src/components/Filters.jsx`
  - `client/src/pages/MainPage.jsx`

## 4. Backend and Database
- **What we used it for:** Building and reviewing the Express API, Mongoose schema, and React data synchronization.
- **Problem & resolution:** After replacing mock data with the API, the UI stayed out of sync until refresh and invalid inputs triggered server errors; AI helped update React state after mutations and improve validation/error handling.
- **Affected files:**
  - `server/server.js`
  - `server/models/Movie.js`
  - `server/routes/movies.js`
  - `server/seed.js`
  - `client/src/api.js`
  - `client/src/components/MovieForm.jsx`
  - `client/src/utils.js`

## 5. Login and Authorization
- **What we used it for:** Implementing and reviewing registration, login, logout, sessions, and ownership checks.
- **Problem & resolution:** Users lost session state on refresh, and hiding buttons in the UI did not block unauthorized API requests; AI helped verify sessions on load, hash passwords, and enforce owner checks on the server.
- **Affected files:**
  - `server/models/User.js`
  - `server/routes/auth.js`
  - `server/middleware/auth.js`
  - `server/routes/movies.js`
  - `client/src/context/AuthContext.jsx`
  - `client/src/pages/LoginPage.jsx`
  - `client/src/pages/RegisterPage.jsx`
  - `client/src/App.jsx`

## 6. Deployment
- **What we used it for:** Configuring client and API deployment on Render.
- **Problem & resolution:** Cross-domain deployment prevented browsers from retaining session cookies; AI helped adjust cookie settings, CORS/URLs, and environment variables.
- **Affected files:**
  - `client/vite.config.js`
  - `client/src/api.js`
  - `server/server.js`
  - `README.md`
