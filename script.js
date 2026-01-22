const API_KEY = "d3eb4ee880c00b881f61549e55a63a42";
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

const moviesContainer = document.getElementById("movies");

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        const movies = data.results;

        movies.forEach(movie => {
            const movieDiv = document.createElement("div");
            movieDiv.classList.add("movie");

            movieDiv.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <p>⭐ ${movie.vote_average}</p>
            `;

            moviesContainer.appendChild(movieDiv);
        });
    })
    .catch(error => {
        console.error("Error fetching movies:", error);
    });
