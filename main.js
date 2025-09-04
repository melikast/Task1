document.addEventListener('DOMContentLoaded', () => {
    const mainApiUrl = 'https://ylnk.site/test/?action=info&id=2501';

    fetch(mainApiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            populateMovieInfo(data);
            fetchRelatedMovies(299536); // Using a hardcoded movie ID for demonstration
        })
        .catch(error => {
            console.error('There has been a problem with your fetch operation:', error);
            document.getElementById('title-fa').textContent = 'خطا در بارگذاری اطلاعات';
        });

    const starsContainer = document.querySelector('.stars');
    starsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('star')) {
            const ratingValue = e.target.dataset.value;
            starsContainer.dataset.rating = ratingValue;
            alert(`شما امتیاز ${ratingValue} را ثبت کردید.`);
        }
    });
});

function populateMovieInfo(data) {
    if (!data.ratings) {
        data.ratings = {
            imdb: { rate: "7.8" },
            rotten_tomatoes: { rate: "85" },
            metacritic: { rate: "75" }
        };
    }

    document.getElementById('title-fa').textContent = data.title_fa;
    document.getElementById('title-en-year').textContent = `${data.title_en} (${data.year})`;
    
    if (data.episodes && data.episodes.length > 0) {
        document.getElementById('video-poster').src = data.episodes[0].poster;
    }

    document.getElementById('rotten-tomatoes-rating').textContent = data.ratings?.rotten_tomatoes ? `${data.ratings.rotten_tomatoes.rate}%` : '-';
    document.getElementById('metacritic-rating').textContent = data.ratings?.metacritic ? `${data.ratings.metacritic.rate}%` : '-';
    document.getElementById('director').textContent = data.director || 'نامشخص';
    document.getElementById('actors').textContent = data.actors || 'نامشخص';
    document.getElementById('genre').textContent = data.genre || 'نامشخص';
    document.getElementById('summary').textContent = data.summary || 'خلاصه داستان موجود نیست.';

    document.getElementById('sub-header-title').textContent = data.title_en.toUpperCase();
    document.getElementById('sub-header-subtitle').textContent = data.title_fa;
    document.getElementById('sub-header-imdb').textContent = data.ratings?.imdb?.rate || '-';
}

function fetchRelatedMovies(movieId) {
    const apiKey = '8af9d114ac2ebdf63b9204d7869e91e4'; 

    const relatedApiUrl = `https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${apiKey}&language=en-US&page=1`;
    const imagePrefix = 'https://image.tmdb.org/t/p/w500';

    const relatedListContainer = document.getElementById('related-movies-list');
    relatedListContainer.innerHTML = '';

    fetch(relatedApiUrl)
        .then(response => response.json())
        .then(data => {
            if (data.results && Array.isArray(data.results)) {
                const relatedMovies = data.results.slice(0, 10);

                relatedMovies.forEach(movie => {
                    if (movie.poster_path) {
                        const movieItem = document.createElement('div');
                        movieItem.classList.add('related-movie-item');
                        
                        movieItem.innerHTML = `
                            <img src="${imagePrefix}${movie.poster_path}" alt="${movie.title}" class="related-movie-poster">
                            <div class="related-movie-info">
                                <div class="related-movie-title">${movie.title} (${new Date(movie.release_date).getFullYear() || ''})</div>
                                <div class="related-movie-details">
                                    <span>فصل ۱</span>
                                    <span>قسمت ۱</span>
                                </div>
                                <div class="related-movie-tags">
                                    <span class="tag tag-dubbed">دوبله</span>
                                    <span class="tag tag-subtitle">زیرنویس</span>
                                    <span class="tag tag-hot">🔥</span>
                                </div>
                            </div>
                        `;
                        relatedListContainer.appendChild(movieItem);
                    }
                });
            } else {
                 relatedListContainer.innerHTML = '<p style="color: var(--text-secondary); padding: 10px;">فیلم مرتبطی یافت نشد.</p>';
            }
        })
        .catch(error => {
            console.error('Error fetching related movies:', error);
            relatedListContainer.innerHTML = '<p style="color: var(--text-secondary);">خطا در دریافت لیست</p>';
        });
}