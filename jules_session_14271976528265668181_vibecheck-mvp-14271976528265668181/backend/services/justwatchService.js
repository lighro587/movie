const axios = require('axios');

// Note: JustWatch API is often restricted. For MVP, we'll use a mock or a placeholder.
const getStreamingAvailability = async (title) => {
  // In a real app, this would call JustWatch or a similar aggregator.
  // For now, we return mock data based on the title.
  
  const mockProviders = [
    { name: 'Netflix', icon: 'https://www.netflix.com/favicon.ico' },
    { name: 'Disney+', icon: 'https://www.disneyplus.com/favicon.ico' },
    { name: 'Amazon Prime', icon: 'https://www.amazon.com/favicon.ico' },
    { name: 'Apple TV+', icon: 'https://www.apple.com/favicon.ico' },
    { name: 'Hulu', icon: 'https://www.hulu.com/favicon.ico' }
  ];

  // For MVP, we simulate provider matching
  return {
    title: title,
    providers: mockProviders.filter(() => Math.random() > 0.4)
  };
};

module.exports = { getStreamingAvailability };
