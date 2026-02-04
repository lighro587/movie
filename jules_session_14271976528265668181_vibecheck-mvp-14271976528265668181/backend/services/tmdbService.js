const axios = require('axios');

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const getMovieDetails = async (movieId) => {
  if (!TMDB_API_KEY) {
    return {
      id: movieId,
      title: 'Mock Movie Title',
      overview: 'This is a mock overview of the movie.',
      poster_path: 'https://via.placeholder.com/500x750?text=No+Poster',
      release_date: '2023-01-01',
    };
  }

  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${movieId}`, {
      params: { api_key: TMDB_API_KEY },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching from TMDB:', error.message);
    throw error;
  }
};

const searchMovies = async (query) => {
  if (!TMDB_API_KEY) {
    return [
      { id: 1, title: 'Mock Movie 1', overview: 'Overview 1' },
      { id: 2, title: 'Mock Movie 2', overview: 'Overview 2' },
    ];
  }

  try {
    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: { api_key: TMDB_API_KEY, query },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching TMDB:', error.message);
    throw error;
  }
};

module.exports = { getMovieDetails, searchMovies };
