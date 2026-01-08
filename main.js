const API_KEY = "e3eba846fb6af8da7df4730f6734f0f7";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const moviesEl = document.getElementById("movies");
const buttons = document.querySelectorAll(".categories button");
const modal = document.getElementById("movie-modal");
const closeBtn = document.querySelector(".close-btn");

async function getMovies(genre = "all") {
  moviesEl.innerHTML = "<p>Loading...</p>";

  let url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;

  if (genre !== "all") {
    url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${genre}`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();
    showMovies(data.results);
  } catch (error) {
    moviesEl.innerHTML = "Xatolik yuz berdi 😕";
    console.error(error);
  }
}

function showMovies(movies) {
  moviesEl.innerHTML = "";

  movies.forEach((movie) => {
    if (!movie.poster_path) return;

    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
    `;

    card.addEventListener("click", () => openModal(movie));

    moviesEl.appendChild(card);
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const genre = btn.getAttribute("data-genre");
    getMovies(genre);
  });
});

getMovies();

const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDate = document.getElementById("modal-date");
const modalPopularity = document.getElementById("modal-popularity");
const modalLang = document.getElementById("modal-lang");
const modalOverview = document.getElementById("modal-overview");

function openModal(movie) {
  modal.classList.remove("hidden");

  modalImg.src = IMG_URL + movie.backdrop_path;
  modalTitle.textContent = movie.title;
  modalDate.textContent = movie.release_date;
  modalPopularity.textContent = movie.popularity;
  modalLang.textContent = movie.original_language;
  modalOverview.textContent = movie.overview;
}

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
