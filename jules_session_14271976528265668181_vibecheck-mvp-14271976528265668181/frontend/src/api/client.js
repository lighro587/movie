import axios from 'axios';

// Replace with your machine's local IP if testing on a physical device
const BASE_URL = 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getRecommendations = (userId, vibeData) => {
  return apiClient.post('/recommendations', { userId, vibeData });
};

export default apiClient;
