# Movies Catalog App 

A full-stack MERN web application for browsing, searching, sorting and managing movies. Created for the Web Applications Programming and Engineering course.

## Team Members
* Raneen Attieh Mohammed Omar - ID: 2431788
* Hala Burhan Mohammad Joudeh - ID: 2431645
* Raghad Ziad Abu-Shuaib - ID: 2433627

  ## Technologies Used
- **Frontend:** React (Vite), JavaScript, CSS
- **Backend:** Node.js, Express.js, Express sessions
- **Database:** MongoDB, Mongoose
- **Deployment:** Render (Static Site & Web Service)

## Features
- View a list of 30 movies with their category, rating, and release year.
- Search movies by title and sort them simultaneously.
- Navigation between Home (Movies), Login, Register, and About pages.
- Responsive design that works on both desktop and mobile screens.
- Register, login and logout using sessions.
- Logged-in users can add movies.
- Only the owner can edit or delete a movie.
- Movies are saved in a MongoDB database.
  
## How to Run Locally
1. Clone this repository:
```
git clone https://github.com/halajoudeh2006/Web-project-.git
cd Web-project-
```
2. Create a `.env` file inside the `server` folder:
```
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```
3. Create a `.env` file inside the `client` folder:
```
VITE_API_URL=http://localhost:5000
```
4. Run the server:
```
cd server
npm install
npm start
```
5. Open a second terminal in the main folder and run the client:
```
cd client
npm install
npm run dev
```
6. Open `http://localhost:5173` in the browser.

## Environment Variables
- Server: `MONGO_URI`, `SESSION_SECRET`, `CLIENT_URL`, `PORT` (optional), `NODE_ENV` (production only)
- Client: `VITE_API_URL`

## Deployed URLs
- Website: https://web-project-4yyi.onrender.com
- API: https://movieverse-zqsw.onrender.com

## Team Contributions
- Raneen: CSS and responsive design (M1). Authentication, sessions and owner permissions on the server (M2).
- Hala: base React code and Render deployment (M1). React and API integration, login/register forms, auth context and full-stack deployment (M2).
- Raghad: Component styling (M1). Express API, MongoDB models, movie CRUD routes and initial Milestone 2 setup (M2).
