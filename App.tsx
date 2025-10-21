import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GameProvider } from './src/context/GameContext';
import AppNavigator from './src/navigation/AppNavigator';
import { LogBox } from 'react-native';

// Ignora um aviso comum do expo-location que não afeta o funcionamento
LogBox.ignoreLogs(['new NativeEventEmitter']); 

export default function App() {
  return (
    <GameProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </GameProvider>
  );
}