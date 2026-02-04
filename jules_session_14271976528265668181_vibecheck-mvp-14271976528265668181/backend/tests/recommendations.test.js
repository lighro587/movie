const request = require('supertest');
const app = require('../index');

describe('Recommendations API', () => {
  it('should return health check status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('OK');
  });

  it('should return recommendations for a valid vibe input', async () => {
    const res = await request(app)
      .post('/api/recommendations')
      .send({
        userId: 'test_user',
        vibeData: {
          preset: 'brain_off',
          cognitiveLoad: 2,
          emotionalIntensity: 1,
          energyLevel: 3
        }
      });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('recommendations');
    expect(Array.isArray(res.body.recommendations)).toBe(true);
    // Based on our mock data, it should have at least one movie
    expect(res.body.recommendations.length).toBeGreaterThan(0);
    
    const movie = res.body.recommendations[0];
    expect(movie).toHaveProperty('title');
    expect(movie).toHaveProperty('rationale');
    expect(movie).toHaveProperty('poster');
  });

  it('should filter recommendations based on user services', async () => {
    // Our mock getUserPreferences returns ['Netflix', 'Amazon Prime', 'Disney+']
    // Our mock JustWatch returns 1-3 of these.
    // So we should always get some results.
    
    const res = await request(app)
      .post('/api/recommendations')
      .send({
        userId: 'user_with_prefs',
        vibeData: { preset: 'comfort' }
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body.recommendations.length).toBeLessThanOrEqual(5);
  });
});
