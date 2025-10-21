import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useGame } from '../context/GameContext';

type RulesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Rules'>;

const RulesScreen = ({ navigation }: { navigation: RulesScreenNavigationProp }) => {
  const { setStartTime } = useGame();

  const handleStartGame = () => {
    setStartTime(Date.now());
    navigation.replace('Game');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Regras da Aventura</Text>
        <View style={styles.ruleItem}><Text style={styles.ruleNumber}>1.</Text><Text style={styles.ruleText}>Use o mapa para navegar até o local indicado.</Text></View>
        <View style={styles.ruleItem}><Text style={styles.ruleNumber}>2.</Text><Text style={styles.ruleText}>Quando estiver a menos de 20 metros, o botão de desafio será habilitado.</Text></View>
        <View style={styles.ruleItem}><Text style={styles.ruleNumber}>3.</Text><Text style={styles.ruleText}>Use o botão de dica para ouvir e ler uma pista sobre o local.</Text></View>
        <View style={styles.ruleItem}><Text style={styles.ruleNumber}>4.</Text><Text style={styles.ruleText}>Digite a "senha" correta para avançar para a próxima fase.</Text></View>
        <Text style={styles.goodLuck}>Boa sorte, caçador(a)!</Text>
      </ScrollView>
      <TouchableOpacity style={styles.button} onPress={handleStartGame}>
        <Text style={styles.buttonText}>Entendi, Começar!</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2c3e50', padding: 20 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#ecf0f1', marginBottom: 40, textAlign: 'center' },
  ruleItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20, width: '90%' },
  ruleNumber: { fontSize: 22, fontWeight: 'bold', color: '#f1c40f', marginRight: 10 },
  ruleText: { fontSize: 18, color: '#bdc3c7', flex: 1 },
  goodLuck: { fontSize: 20, fontStyle: 'italic', color: '#2ecc71', marginTop: 30, textAlign: 'center' },
  button: { backgroundColor: '#3498db', paddingVertical: 18, borderRadius: 30, alignItems: 'center', marginTop: 20, elevation: 5 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default RulesScreen;