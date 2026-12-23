# AI Usage Declaration

We used AI tools (ChatGPT, Gemini and Claude) a lot in this project, especially when we got stuck:

## 1. CSS and Design
* **What we used it for:** Improving the CSS styling to make the website look cleaner and more modern.
* **The problem we had:** The movie cards were overlapping on smaller screens and the page had horizontal scrolling on mobile. AI helped us fix the CSS grid and spacing so it looks good on both laptop and phone.

## 2. Movie Mock Data
* **What we used it for:** Creating the list of 30 movies in our data file.
* **The problem we had:** Writing 30 movies by hand with titles, categories, ratings, and years took too much time and caused syntax errors. AI generated the JavaScript array for us quickly.

## 3. JavaScript Search and Sort
* **What we used it for:** Fixing bugs in the JavaScript code for searching and sorting.
* **The problem we had:** At first, the search bar and the sort dropdown didn't work together properly—when we sorted the movies, the search filter reset. AI helped us combine `filter()` and `sort()` correctly in our React component.

 ## 4. Backend and Database

- **What we used it for:** Building the Express API and the Mongoose schema, and connecting them to React.
- **The problem we had:** After replacing the mock data with the API, the list didn't match the database after adding, editing or deleting until we refreshed the page. Invalid input also caused server errors. AI helped us update the React state correctly and add validation with proper error responses.

## 5. Login and Authorization

- **What we used it for:** Register, login, logout, sessions and owner permissions.
- **The problem we had:** Users were logged out in the interface after refreshing, and hiding the edit and delete buttons didn't stop someone from sending requests directly to the API. AI helped us check the session on page load, hash passwords and verify the movie owner on the server.

## 6. Deployment

- **What we used it for:** Deploying the client and the API on Render.
- **The problem we had:** Login worked locally but failed online because the client and server were on different domains, so the browser didn't keep the session cookie. AI helped us configure cookie settings and environment variables.
