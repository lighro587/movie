import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import VibeInputScreen from './src/screens/VibeInputScreen';
import RecommendationScreen from './src/screens/RecommendationScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="VibeInput"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0A192F',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
          headerTintColor: '#64FFDA',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="VibeInput" 
          component={VibeInputScreen} 
          options={{ title: 'VibeCheck' }}
        />
        <Stack.Screen 
          name="Recommendations" 
          component={RecommendationScreen} 
          options={{ title: 'Your Picks' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
