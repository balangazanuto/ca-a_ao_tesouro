import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importar
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useGame } from '../context/GameContext';

type WelcomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

const WelcomeScreen = ({ navigation }: { navigation: WelcomeScreenNavigationProp }) => {
  const { resetGame } = useGame();
  const [name, setName] = useState('');

  const handleStartAdventure = async () => { // Transformar em async
    if (name.trim() === '') {
      Alert.alert("Nome Inválido", "Por favor, digite seu nome para começar.");
      return;
    }

    try {
      // SALVA O NOME DIRETAMENTE NO ARMAZENAMENTO LOCAL
      await AsyncStorage.setItem('@playerName', name);
    } catch (e) {
      console.error("Erro ao salvar o nome do jogador:", e);
    }

    resetGame();
    navigation.navigate('Rules');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo Treasure Hunt</Text>
      <Text style={styles.subtitle}>Digite seu nome, aventureiro(a)!</Text>
      <TextInput style={styles.input} placeholder="Seu nome aqui..." placeholderTextColor="#95a5a6" value={name} onChangeText={setName} maxLength={15} />
      <TouchableOpacity style={styles.button} onPress={handleStartAdventure}>
        <Text style={styles.buttonText}>Iniciar Aventura</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#1e3a5f' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 18, color: '#bdc3c7', marginBottom: 40, textAlign: 'center' },
  input: { width: '90%', height: 55, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 15, paddingHorizontal: 20, fontSize: 18, color: '#fff', marginBottom: 30, textAlign: 'center', borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.3)' },
  button: { backgroundColor: '#f39c12', paddingVertical: 18, paddingHorizontal: 50, borderRadius: 30, elevation: 5 },
  buttonText: { color: '#1e3a5f', fontSize: 20, fontWeight: 'bold' },
});

export default WelcomeScreen;