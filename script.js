// Movie Database Application with JavaScript

// ============== MOVIE DATA ARRAY ==============
const movies = [
    {
        id: 1,
        title: "The Inception",
        year: 2010,
        genre: "Sci-Fi",
        rating: 8.8,
        image: "https://m.media-amazon.com/images/S/pv-target-images/e826ebbcc692b4d19059d24125cf23699067ab621c979612fd0ca11ab42a65cb._SX1080_FMjpg_.jpg",
        description: "A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. With a team of specialists, he must craft the perfect heist across multiple dreams.",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Ellen Page, Joseph Gordon-Levitt"
    },
    {
        id: 2,
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        rating: 9.0,
        image: "https://i0.wp.com/egreg.io/wp-content/uploads/bat.jpg?fit=640%2C333&ssl=1",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests to fight injustice.",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart"
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        rating: 8.6,
        image: "https://www.slamedia.org/wp-content/uploads/2014/11/interstellar-feat.jpeg",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain"
    },
    {
        id: 4,
        title: "Forrest Gump",
        year: 1994,
        genre: "Drama",
        rating: 8.8,
        image: "https://m.media-amazon.com/images/M/MV5BZTk0ZmUxZTktMDBlNC00YmZhLWJlNzgtMmY4M2NlNWIyYWZhXkEyXkFqcGc@._V1_.jpg",
        description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.",
        director: "Robert Zemeckis",
        cast: "Tom Hanks, Sally Field, Gary Sinise"
    },
    {
        id: 5,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        rating: 9.3,
        image: "https://occ-0-8407-2218.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABQI3NoActYWRcklvkDqCTD1I28IIEHE9nlTkg4YYwSIS2WlbYdFTP8wWx3QauiM43WdMkczB3JF2U-xcqjpENOrmLGCSzJNS4LaY.jpg?r=e7c",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        director: "Frank Darabont",
        cast: "Tim Robbins, Morgan Freeman, Bob Gunton"
    },
    {
        id: 6,
        title: "The Wolf of Wall Street",
        year: 2013,
        genre: "Drama",
        rating: 8.2,
        image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2014/01/16/18/AN34938919Wolf-Of-Wall-Stre.jpg",
        description: "Based on the true story of Jordan Belfort, from his rise as a stockbroker selling penny stocks to his indulgence in every form of excess imaginable.",
        director: "Martin Scorsese",
        cast: "Leonardo DiCaprio, Jonah Hill, Margot Robbie"
    },
    {
        id: 7,
        title: "Pulp Fiction",
        year: 1994,
        genre: "Drama",
        rating: 8.9,
        image: "https://m.media-amazon.com/images/M/MV5BNTY1MzgzOTYxNV5BMl5BanBnXkFtZTgwMDI4OTEwMjE@._V1_.jpg",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        director: "Quentin Tarantino",
        cast: "John Travolta, Uma Thurman, Samuel L. Jackson"
    },
    {
        id: 8,
        title: "The Avengers",
        year: 2012,
        genre: "Action",
        rating: 8.0,
        image: "https://images.ctfassets.net/3sjsytt3tkv5/48dw0Wqg1t7RMqLrtodjqL/d72b35dae2516fa64803f4de2ab8e30f/Avengers-_Endgame_-_Header_Image.jpeg",
        description: "Earth's mightiest heroes must come together and learn to fight as a team to prevent an alien invasion.",
        director: "Joss Whedon",
        cast: "Robert Downey Jr., Chris Evans, Mark Ruffalo"
    },
    {
        id: 9,
        title: "Deadpool",
        year: 2016,
        genre: "Action",
        rating: 8.0,
        image: "https://static0.srcdn.com/wordpress/wp-content/uploads/2024/03/deadpool-ryan-reynolds.jpg?w=1200&h=675&fit=crop",
        description: "A wisecracking mercenary gets experimented on and becomes immortal but is hideously disfigured, and sets out to track down the man responsible.",
        director: "Tim Miller",
        cast: "Ryan Reynolds, Morena Baccarin, T.J. Miller"
    },
    {
        id: 10,
        title: "The Grand Budapest Hotel",
        year: 2014,
        genre: "Comedy",
        rating: 8.1,
        image: "https://www.okcmoa.com/wp-content/uploads/2016/11/The-Grand-Budapest-Hotel-2-1150x586.jpg",
        description: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy under an exceptional concierge.",
        director: "Wes Anderson",
        cast: "Ralph Fiennes, Tony Revolori, Saoirse Ronan"
    }
];

// ============== STATE MANAGEMENT ==============
let currentMovieId = null;
let isDarkMode = false;
let filteredMovies = [...movies];
let viewedMovies = []; // Track viewed movies for highlighting

// ============== DOM ELEMENTS ==============
const homePage = document.getElementById('homePage');
const moviePage = document.getElementById('moviePage');
const moviesList = document.getElementById('moviesList');
const movieDetail = document.getElementById('movieDetail');
const homeBtn = document.getElementById('homeBtn');
const backBtn = document.getElementById('backBtn');
const styleToggleBtn = document.getElementById('styleToggleBtn');
const searchInput = document.getElementById('searchInput');
const genreFilter = document.getElementById('genreFilter');

// ============== INITIALIZATION ==============
document.addEventListener('DOMContentLoaded', () => {
    renderHomePage();
    attachEventListeners();
});

// ============== EVENT LISTENERS ==============
function attachEventListeners() {
    homeBtn.addEventListener('click', showHomePage);
    backBtn.addEventListener('click', showHomePage);
    styleToggleBtn.addEventListener('click', toggleDarkMode);
    searchInput.addEventListener('input', filterMovies);
    genreFilter.addEventListener('change', filterMovies);
}

// ============== HOME PAGE FUNCTIONALITY ==============
function renderHomePage() {
    moviesList.innerHTML = '';
    
    // Use forEach to iterate through filtered movies
    filteredMovies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesList.appendChild(movieCard);
        
        // Add click event listener to each movie card
        movieCard.addEventListener('click', () => {
            showMovieDetail(movie.id);
        });
    });
}

// Create individual movie card with HTML structure
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'bg-white dark:bg-slate-700 rounded-lg overflow-hidden shadow-lg cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl';
    card.id = `movie-${movie.id}`;
    
    // Add highlighted class if movie was previously viewed
    if (viewedMovies.includes(movie.id)) {
        card.classList.add('ring-4', 'ring-yellow-400', 'shadow-yellow-400/60');
    }
    
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}" class="w-full h-80 object-cover bg-gradient-to-br from-purple-600 to-purple-800">
        <div class="p-4">
            <h3 class="text-xl font-bold mb-2 text-gray-800 dark:text-white">${movie.title}</h3>
            <div class="flex justify-between items-center mb-2 text-sm text-gray-600 dark:text-gray-400">
                <span class="bg-purple-600 text-white px-2 py-1 rounded text-xs">${movie.year}</span>
                <span class="text-yellow-500 font-bold">⭐ ${movie.rating}</span>
            </div>
            <span class="inline-block bg-purple-700 text-white px-3 py-1 rounded text-sm mt-2">${movie.genre}</span>
        </div>
    `;
    
    return card;
}

// ============== MOVIE DETAIL PAGE ==============
function showMovieDetail(movieId) {
    // Use Find method to locate the specific movie
    const movie = movies.find(m => m.id === movieId);
    
    if (!movie) return;
    
    currentMovieId = movieId;
    
    // Add to viewed movies if not already there
    if (!viewedMovies.includes(movieId)) {
        viewedMovies.push(movieId);
    }
    
    // Highlight the movie card on home page
    updateMovieHighlight(movieId);
    
    // Render detail page
    movieDetail.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <img src="${movie.image}" alt="${movie.title}" class="w-full h-96 object-cover rounded-lg bg-gradient-to-br from-purple-600 to-purple-800">
            <div class="lg:col-span-2">
                <h2 class="text-4xl font-bold mb-4 text-gray-800 dark:text-white">${movie.title}</h2>
                <div class="flex flex-wrap gap-6 mb-6">
                    <div class="flex flex-col gap-1">
                        <span class="font-bold text-purple-600 dark:text-purple-400 text-sm">Year</span>
                        <span class="text-xl text-gray-800 dark:text-white">${movie.year}</span>
                    </div>
                    <div class="flex flex-col gap-1">
                        <span class="font-bold text-purple-600 dark:text-purple-400 text-sm">Genre</span>
                        <span class="text-xl text-gray-800 dark:text-white">${movie.genre}</span>
                    </div>
                    <div class="flex flex-col gap-1">
                        <span class="font-bold text-purple-600 dark:text-purple-400 text-sm">Rating</span>
                        <span class="text-xl text-gray-800 dark:text-white">⭐ ${movie.rating}/10</span>
                    </div>
                    <div class="flex flex-col gap-1">
                        <span class="font-bold text-purple-600 dark:text-purple-400 text-sm">Director</span>
                        <span class="text-xl text-gray-800 dark:text-white">${movie.director}</span>
                    </div>
                </div>
                <h4 class="font-bold mt-4 text-gray-800 dark:text-white">Cast</h4>
                <p class="text-gray-600 dark:text-gray-400 mt-2">${movie.cast}</p>
            </div>
        </div>
        <div class="mb-8">
            <h3 class="text-2xl font-bold mb-3 text-gray-800 dark:text-white">Synopsis</h3>
            <p class="leading-relaxed text-gray-700 dark:text-gray-300">${movie.description}</p>
        </div>
        <div class="flex flex-wrap gap-3" id="styleButtons">
            <button class="style-btn active px-5 py-2 border-2 border-purple-600 bg-purple-600 text-white rounded-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg" data-style="normal">Normal Style</button>
            <button class="style-btn px-5 py-2 border-2 border-purple-600 bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 rounded-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg" data-style="enhanced">Enhanced Style</button>
            <button class="style-btn px-5 py-2 border-2 border-purple-600 bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 rounded-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg" data-style="minimalist">Minimalist</button>
        </div>
    `;
    
    // Attach style button listeners
    const styleButtons = document.querySelectorAll('.style-btn');
    styleButtons.forEach(btn => {
        btn.addEventListener('click', () => changeMovieStyle(btn, movie));
    });
    
    // Switch to detail page
    switchPage('movie');
}

// Change movie detail page styling
function changeMovieStyle(btn, movie) {
    // Remove active class from all style buttons
    document.querySelectorAll('.style-btn').forEach(button => {
        button.classList.remove('active', 'bg-purple-600', 'text-white', 'border-purple-700');
        button.classList.add('bg-white', 'dark:bg-slate-700', 'text-purple-600', 'dark:text-purple-400', 'border-purple-600');
    });
    
    // Add active class to clicked button
    btn.classList.remove('bg-white', 'dark:bg-slate-700', 'text-purple-600', 'dark:text-purple-400');
    btn.classList.add('active', 'bg-purple-700', 'text-white', 'border-purple-700');
    
    const style = btn.getAttribute('data-style');
    const detailDiv = document.querySelector('.movie-detail');
    
    // Remove previous style classes and inline styles
    detailDiv.classList.remove('enhanced-style', 'minimalist-style');
    
    // Apply new style
    if (style === 'enhanced') {
        detailDiv.classList.add('enhanced-style');
        detailDiv.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        detailDiv.style.color = 'white';
    } else if (style === 'minimalist') {
        detailDiv.classList.add('minimalist-style');
        detailDiv.style.background = '#f5f5f5';
        detailDiv.style.padding = '50px';
    } else {
        detailDiv.style.background = '';
        detailDiv.style.color = '';
    }
}

// Highlight movie when viewed
function updateMovieHighlight(movieId) {
    const movieCard = document.getElementById(`movie-${movieId}`);
    if (movieCard) {
        // Use classList.add to highlight the viewed movie with golden border
        movieCard.classList.add('ring-4', 'ring-yellow-400', 'shadow-yellow-400/60');
    }
}

// ============== PAGE NAVIGATION ==============
function switchPage(page) {
    const homePage = document.getElementById('homePage');
    const moviePage = document.getElementById('moviePage');
    
    if (page === 'home') {
        homePage.classList.remove('hidden');
        moviePage.classList.add('hidden');
    } else {
        homePage.classList.add('hidden');
        moviePage.classList.remove('hidden');
    }
}

function showHomePage() {
    switchPage('home');
    renderHomePage();
    updateActiveNavBtn('home');
}

function updateActiveNavBtn(page) {
    homeBtn.classList.toggle('active', page === 'home');
}

// ============== FILTERING FUNCTIONALITY ==============
function filterMovies() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    
    // Use Filter method to filter movies based on search and genre
    filteredMovies = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm) ||
                            movie.description.toLowerCase().includes(searchTerm);
        const matchesGenre = !selectedGenre || movie.genre === selectedGenre;
        
        return matchesSearch && matchesGenre;
    });
    
    renderHomePage();
}

// ============== DARK MODE TOGGLE ==============
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    
    // Update button text
    styleToggleBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    
    // Save preference to localStorage
    localStorage.setItem('darkMode', isDarkMode);
}

// Load dark mode preference on page load
window.addEventListener('load', () => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
        styleToggleBtn.textContent = '☀️ Light Mode';
    }
});

// ============== UTILITY FUNCTIONS ==============
// Function to get all movies of a specific genre using Filter
function getMoviesByGenre(genre) {
    return movies.filter(movie => movie.genre === genre);
}

// Function to get top-rated movies using Filter and sort
function getTopRatedMovies(limit = 5) {
    return movies
        .filter(movie => movie.rating >= 8.0)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

// Function to search movies by title using Find
function searchMovieByTitle(title) {
    return movies.find(movie => 
        movie.title.toLowerCase() === title.toLowerCase()
    );
}

// Function to get movies viewed in this session
function getViewedMovies() {
    // Use Filter with the viewedMovies array to return movie objects
    return movies.filter(movie => viewedMovies.includes(movie.id));
}

// Console examples to demonstrate array methods
console.log('=== Movie Database Examples ===');
console.log('Action Movies:', getMoviesByGenre('Action'));
console.log('Top Rated Movies:', getTopRatedMovies(3));
console.log('Search "Inception":', searchMovieByTitle('The Inception'));
