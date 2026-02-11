// Movie Database
const moviesData = [
    {
        id: 1,
        title: "Inception",
        genre: "Sci-Fi",
        rating: 8.8,
        year: 2010,
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
        description: "A skilled thief who steals corporate secrets through the use of dream-sharing technology.",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Marion Cotillard, Ellen Page",
        duration: "148 min"
    },
    {
        id: 2,
        title: "The Shawshank Redemption",
        genre: "Drama",
        rating: 9.3,
        year: 1994,
        image: "https://images.unsplash.com/photo-1533613220915-609f21a91335?w=400&h=600&fit=crop",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption.",
        director: "Frank Darabont",
        cast: "Tim Robbins, Morgan Freeman",
        duration: "142 min"
    },
    {
        id: 3,
        title: "The Dark Knight",
        genre: "Action",
        rating: 9.0,
        year: 2008,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop",
        description: "When the menace known as the Joker wreaks havoc, the Dark Knight must accept one of the greatest tests.",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        duration: "152 min"
    },
    {
        id: 4,
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: 8.6,
        year: 2014,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=600&fit=crop",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        duration: "169 min"
    },
    {
        id: 5,
        title: "Pulp Fiction",
        genre: "Thriller",
        rating: 8.9,
        year: 1994,
        image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        description: "The lives of two mob hitmen, a boxer, a gangster's wife intertwine in four tales of violence.",
        director: "Quentin Tarantino",
        cast: "John Travolta, Samuel L. Jackson, Uma Thurman",
        duration: "154 min"
    },
    {
        id: 6,
        title: "Forrest Gump",
        genre: "Drama",
        rating: 8.8,
        year: 1994,
        image: "https://images.unsplash.com/photo-1489599849228-ed2ca9487eec?w=400&h=600&fit=crop",
        description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
        director: "Robert Zemeckis",
        cast: "Tom Hanks, Sally Field, Gary Sinise",
        duration: "142 min"
    },
    {
        id: 7,
        title: "The Matrix",
        genre: "Sci-Fi",
        rating: 8.7,
        year: 1999,
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=600&fit=crop",
        description: "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
        director: "Lana Wachowski, Lilly Wachowski",
        cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        duration: "136 min"
    },
    {
        id: 8,
        title: "Goodfellas",
        genre: "Thriller",
        rating: 8.7,
        year: 1990,
        image: "https://images.unsplash.com/photo-1546027658-7aa750153465?w=400&h=600&fit=crop",
        description: "The story of Henry Hill and his life in the mafia, covering his relationship with his wife and his mob partners.",
        director: "Martin Scorsese",
        cast: "Robert De Niro, Ray Liotta, Paul Sorvino",
        duration: "146 min"
    },
    {
        id: 9,
        title: "Avatar",
        genre: "Sci-Fi",
        rating: 8.0,
        year: 2009,
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
        description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders.",
        director: "James Cameron",
        cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        duration: "162 min"
    },
    {
        id: 10,
        title: "The Shining",
        genre: "Thriller",
        rating: 8.4,
        year: 1980,
        image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400&h=600&fit=crop",
        description: "A family isolated in a snowbound hotel becomes the focus of supernatural forces trying to drive them mad.",
        director: "Stanley Kubrick",
        cast: "Jack Nicholson, Shelley Duvall, Danny Lloyd",
        duration: "146 min"
    },
    {
        id: 11,
        title: "Parasite",
        genre: "Thriller",
        rating: 8.5,
        year: 2019,
        image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family.",
        director: "Bong Joon-ho",
        cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        duration: "132 min"
    },
    {
        id: 12,
        title: "Joker",
        genre: "Drama",
        rating: 8.4,
        year: 2019,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=600&fit=crop",
        description: "A mentally troubled comedian embarks on a downward spiral that leads to the creation of an infamous character.",
        director: "Todd Phillips",
        cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
        duration: "122 min"
    },
    {
        id: 13,
        title: "The Lion King",
        genre: "Comedy",
        rating: 8.5,
        year: 1994,
        image: "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=400&h=600&fit=crop",
        description: "Lion prince Simba flees his kingdom after the death of his father, only to discover the truth about his past.",
        director: "Roger Allers, Rob Minkoff",
        cast: "James Earl Jones, Jeremy Irons, Matthew Broderick",
        duration: "88 min"
    },
    {
        id: 14,
        title: "Mad Max Fury Road",
        genre: "Action",
        rating: 8.1,
        year: 2015,
        image: "https://images.unsplash.com/photo-1568876694728-451bbf694b39?w=400&h=600&fit=crop",
        description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland.",
        director: "George Miller",
        cast: "Tom Hardy, Charlize Theron, Nicholas Hoult",
        duration: "120 min"
    },
    {
        id: 15,
        title: "The Grand Budapest Hotel",
        genre: "Comedy",
        rating: 8.1,
        year: 2014,
        image: "https://images.unsplash.com/photo-1559329007-40790c9c71a7?w=400&h=600&fit=crop",
        description: "A writer encounters the owner of an aging high-class hotel who tells him stories of his early years in charge.",
        director: "Wes Anderson",
        cast: "Ralph Fiennes, Tony Revolori, Saoirse Ronan",
        duration: "99 min"
    }
];

// DOM Elements
const moviesGrid = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const genreFilter = document.getElementById('genreFilter');
const movieModal = document.getElementById('movieModal');
const closeBtn = document.getElementById('closeBtn');
const loading = document.getElementById('loading');
const noResults = document.getElementById('noResults');

// Initialize
let filteredMovies = [...moviesData];

document.addEventListener('DOMContentLoaded', () => {
    displayMovies(filteredMovies);
    attachEventListeners();
});

// Event Listeners
function attachEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    genreFilter.addEventListener('change', handleGenreFilter);
    closeBtn.addEventListener('click', closeModal);
    movieModal.addEventListener('click', (e) => {
        if (e.target === movieModal) closeModal();
    });
}

// Search Handler
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredMovies = [...moviesData];
    } else {
        filteredMovies = moviesData.filter(movie =>
            movie.title.toLowerCase().includes(searchTerm) ||
            movie.description.toLowerCase().includes(searchTerm)
        );
    }
    
    applyFilters();
}

// Genre Filter Handler
function handleGenreFilter() {
    applyFilters();
}

// Apply all filters
function applyFilters() {
    const selectedGenre = genreFilter.value;
    
    let result = filteredMovies;
    
    if (selectedGenre) {
        result = result.filter(movie => movie.genre === selectedGenre);
    }
    
    displayMovies(result);
}

// Display Movies
function displayMovies(movies) {
    loading.style.display = 'none';
    
    if (movies.length === 0) {
        moviesGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    moviesGrid.innerHTML = movies.map(movie => createMovieCard(movie)).join('');
    
    // Add click listeners to cards
    document.querySelectorAll('.movie-card').forEach(card => {
        card.addEventListener('click', () => {
            const movieId = card.dataset.movieId;
            const movie = moviesData.find(m => m.id === parseInt(movieId));
            openModal(movie);
        });
    });
}

// Create Movie Card HTML
function createMovieCard(movie) {
    return `
        <div class="movie-card" data-movie-id="${movie.id}">
            <div class="movie-poster">
                <img src="${movie.image}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/400x600?text=No+Image'">
                <div class="movie-overlay">
                    <button class="play-btn">
                        <i class="fas fa-play"></i>
                    </button>
                </div>
                <div class="movie-rating">
                    <i class="fas fa-star"></i> ${movie.rating}
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span>${movie.duration}</span>
                </div>
                <span class="movie-genre">${movie.genre}</span>
                <p class="movie-description">${movie.description}</p>
            </div>
        </div>
    `;
}

// Open Modal
function openModal(movie) {
    document.getElementById('modalImage').src = movie.image;
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalRating').innerHTML = `<i class="fas fa-star"></i> ${movie.rating}/10`;
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalGenre').textContent = movie.genre;
    document.getElementById('modalDescription').textContent = movie.description;
    document.getElementById('modalDirector').textContent = movie.director;
    document.getElementById('modalCast').textContent = movie.cast;
    document.getElementById('modalDuration').textContent = movie.duration;
    
    movieModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Watch button action
    document.getElementById('watchBtn').onclick = () => {
        alert(`🎬 Now playing: ${movie.title}\n\nEnjoy the movie!`);
    };
}

// Close Modal
function closeModal() {
    movieModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add keyboard shortcut to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && movieModal.classList.contains('active')) {
        closeModal();
    }
});
