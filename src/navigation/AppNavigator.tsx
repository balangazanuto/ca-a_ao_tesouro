import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import RulesScreen from '../screens/RulesScreen';
import GameScreen from '../screens/GameScreen';
import EndScreen from '../screens/EndScreen';
import RankingScreen from '../screens/RankingScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Rules: undefined;
  Game: undefined;
  End: undefined;
  Ranking: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Rules" component={RulesScreen} />
      <Stack.Screen name="Game" component={GameScreen} />
      <Stack.Screen name="End" component={EndScreen} />
      <Stack.Screen name="Ranking" component={RankingScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;