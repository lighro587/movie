const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock_key',
});

const getRecommendations = async (vibeData) => {
  const { preset, cognitiveLoad, emotionalIntensity, energyLevel, textInput } = vibeData;

  const prompt = `
    You are a movie recommendation expert. 
    The user is looking for a movie with the following context:
    - Preset: ${preset}
    - Cognitive Load (0-10): ${cognitiveLoad}
    - Emotional Intensity (Light -> Dark): ${emotionalIntensity}
    - Energy Level (Calm -> Intense): ${energyLevel}
    ${textInput ? `- Additional Context: "${textInput}"` : ''}

    Recommend 3-5 movies that fit this emotional and cognitive state.
    For each movie, provide:
    1. Title
    2. A 1-sentence emotional rationale (e.g., "Low-stakes humor, familiar structure, zero mental load")
    
    Format the response as a JSON array of objects with keys "title" and "rationale".
  `;

  if (!process.env.OPENAI_API_KEY) {
    // Return mock recommendations if no API key
    return [
      { title: 'The Grand Budapest Hotel', rationale: 'Whimsical visuals and lighthearted caper energy, perfect for a brain-off evening.' },
      { title: 'Spirited Away', rationale: 'Magical atmosphere and comforting themes that provide emotional payoff without high mental load.' },
      { title: 'Paddington 2', rationale: 'Pure comfort and kindness, ideal for winding down after a long day.' }
    ];
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    const content = JSON.parse(response.choices[0].message.content);
    return content.movies || content.recommendations || content;
  } catch (error) {
    console.error('Error with OpenAI:', error);
    return [
      { title: 'The Shawshank Redemption', rationale: 'High emotional payoff and a sense of hope, fitting for an emotionally heavy mood.' }
    ];
  }
};

module.exports = { getRecommendations };
