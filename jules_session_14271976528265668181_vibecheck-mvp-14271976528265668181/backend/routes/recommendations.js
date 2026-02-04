const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../services/openaiService');
const { searchMovies, getMovieDetails } = require('../services/tmdbService');
const { getStreamingAvailability } = require('../services/justwatchService');
const { getUserPreferences } = require('../services/firebase.js');

router.post('/', async (req, res) => {
  try {
    const { userId, vibeData } = req.body;
    
    // 1. Get Recommendations from AI
    const aiRecs = await getRecommendations(vibeData);
    
    // 2. Fetch User Preferences (Streaming Services)
    const userPrefs = await getUserPreferences(userId);
    const userServices = userPrefs.streamingServices || [];

    // 3. Enrich with TMDB data and check availability
    const enrichedRecs = await Promise.all(aiRecs.map(async (rec) => {
      // Find movie on TMDB
      const results = await searchMovies(rec.title);
      const movie = results[0]; // Take the first result
      
      if (!movie) return null;

      const details = await getMovieDetails(movie.id);
      const availability = await getStreamingAvailability(rec.title);

      // Filter by availability if user has preferences
      const availableOnUserServices = availability.providers.some(p => 
        userServices.includes(p.name)
      );

      // If user has no services selected, we show all (or we could show only available ones if required)
      // The requirement says "Results never show unavailable titles"
      if (userServices.length > 0 && !availableOnUserServices) {
        return null;
      }

      const poster = details.poster_path.startsWith('http') 
        ? details.poster_path 
        : `https://image.tmdb.org/t/p/w500${details.poster_path}`;

      return {
        ...rec,
        tmdbId: movie.id,
        poster,
        overview: details.overview,
        availability: availability.providers
      };
    }));

    // Filter out nulls (movies not found or not available)
    const finalRecs = enrichedRecs.filter(r => r !== null).slice(0, 5);

    res.json({ recommendations: finalRecs });
  } catch (error) {
    console.error('Error in recommendations route:', error);
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

module.exports = router;
