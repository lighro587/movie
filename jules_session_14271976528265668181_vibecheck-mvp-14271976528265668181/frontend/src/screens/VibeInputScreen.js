import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';

const PRESETS = [
  { id: 'brain_off', label: 'Brain Off', cognitive: 2, emotional: 3, energy: 3 },
  { id: 'comfort', label: 'Comfort Watch', cognitive: 3, emotional: 2, energy: 2 },
  { id: 'heavy', label: 'Emotionally Heavy', cognitive: 7, emotional: 9, energy: 4 },
  { id: 'high_energy', label: 'High Energy', cognitive: 5, emotional: 5, energy: 9 },
];

const VibeInputScreen = ({ navigation }) => {
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [cognitiveLoad, setCognitiveLoad] = useState(5);
  const [emotionalIntensity, setEmotionalIntensity] = useState(5);
  const [energyLevel, setEnergyLevel] = useState(5);

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset.id);
    setCognitiveLoad(preset.cognitive);
    setEmotionalIntensity(preset.emotional);
    setEnergyLevel(preset.energy);
  };

  const handleFindMovies = () => {
    navigation.navigate('Recommendations', {
      vibeData: {
        preset: selectedPreset,
        cognitiveLoad,
        emotionalIntensity,
        energyLevel
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>What's the vibe?</Text>
      
      <View style={styles.presetsContainer}>
        {PRESETS.map((preset) => (
          <TouchableOpacity
            key={preset.id}
            style={[
              styles.presetButton,
              selectedPreset === preset.id && styles.selectedPreset
            ]}
            onPress={() => handlePresetSelect(preset)}
          >
            <Text style={styles.presetText}>{preset.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.slidersContainer}>
        <View style={styles.sliderGroup}>
          <Text style={styles.label}>Cognitive Load: {cognitiveLoad}</Text>
          <Slider
            minimumValue={0}
            maximumValue={10}
            step={1}
            value={cognitiveLoad}
            onValueChange={setCognitiveLoad}
            minimumTrackTintColor="#4A90E2"
            maximumTrackTintColor="#2C3E50"
          />
        </View>

        <View style={styles.sliderGroup}>
          <Text style={styles.label}>Emotional Intensity: {emotionalIntensity}</Text>
          <Slider
            minimumValue={0}
            maximumValue={10}
            step={1}
            value={emotionalIntensity}
            onValueChange={setEmotionalIntensity}
            minimumTrackTintColor="#E74C3C"
            maximumTrackTintColor="#2C3E50"
          />
        </View>

        <View style={styles.sliderGroup}>
          <Text style={styles.label}>Energy Level: {energyLevel}</Text>
          <Slider
            minimumValue={0}
            maximumValue={10}
            step={1}
            value={energyLevel}
            onValueChange={setEnergyLevel}
            minimumTrackTintColor="#F1C40F"
            maximumTrackTintColor="#2C3E50"
          />
        </View>
      </View>

      <TouchableOpacity style={styles.findButton} onPress={handleFindMovies}>
        <Text style={styles.findButtonText}>Find Movies</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A192F', // Deep blue
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E6F1FF',
    marginVertical: 30,
    textAlign: 'center',
  },
  presetsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  presetButton: {
    width: '48%',
    backgroundColor: '#172A45',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },
  selectedPreset: {
    borderColor: '#64FFDA',
    borderWidth: 2,
  },
  presetText: {
    color: '#CCD6F6',
    fontWeight: '600',
  },
  slidersContainer: {
    marginBottom: 40,
  },
  sliderGroup: {
    marginBottom: 25,
  },
  label: {
    color: '#8892B0',
    marginBottom: 10,
    fontSize: 16,
  },
  findButton: {
    backgroundColor: '#64FFDA',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 50,
  },
  findButtonText: {
    color: '#0A192F',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default VibeInputScreen;
