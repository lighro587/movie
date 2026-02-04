import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { getRecommendations } from '../api/client';

const RecommendationScreen = ({ route }) => {
  const { vibeData } = route.params;
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await getRecommendations('demo_user', vibeData);
      setRecommendations(response.data.recommendations);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch recommendations. Is the backend running?');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#64FFDA" />
        <Text style={styles.loadingText}>Curating your perfect list...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchRecommendations}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Top Picks</Text>
      <Text style={styles.subtitle}>Selected in under 60 seconds</Text>

      {recommendations.map((movie, index) => (
        <View key={movie.tmdbId || index} style={styles.card}>
          <Image source={{ uri: movie.poster }} style={styles.poster} />
          <View style={styles.cardContent}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <Text style={styles.rationale}>"{movie.rationale}"</Text>
            
            <View style={styles.availabilityContainer}>
              {movie.availability && movie.availability.map((p, i) => (
                <View key={i} style={styles.providerBadge}>
                  <Text style={styles.providerText}>{p.name}</Text>
                </View>
              ))}
            </View>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.watchButton}>
                <Text style={styles.watchButtonText}>Watch Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.skipButton}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A192F',
    padding: 15,
  },
  center: {
    flex: 1,
    backgroundColor: '#0A192F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    color: '#8892B0',
    marginTop: 20,
    fontSize: 16,
  },
  errorText: {
    color: '#E74C3C',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#64FFDA',
    padding: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#0A192F',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E6F1FF',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#8892B0',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#172A45',
    borderRadius: 15,
    marginBottom: 25,
    overflow: 'hidden',
    elevation: 5,
  },
  poster: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 15,
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#CCD6F6',
    marginBottom: 8,
  },
  rationale: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#8892B0',
    marginBottom: 15,
    lineHeight: 20,
  },
  availabilityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  providerBadge: {
    backgroundColor: '#233554',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 8,
    marginBottom: 8,
  },
  providerText: {
    color: '#64FFDA',
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  watchButton: {
    backgroundColor: '#64FFDA',
    flex: 2,
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  watchButtonText: {
    color: '#0A192F',
    fontWeight: 'bold',
  },
  skipButton: {
    borderColor: '#8892B0',
    borderWidth: 1,
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#8892B0',
  },
});

export default RecommendationScreen;
