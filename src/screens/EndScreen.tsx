import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type EndScreenNavigationProp = StackNavigationProp<RootStackParamList, 'End'>;

const EndScreen = ({ navigation }: { navigation: EndScreenNavigationProp }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parabéns!</Text>
      <Text style={styles.subtitle}>Você desvendou todos os mistérios!</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Ranking')}>
        <Text style={styles.buttonText}>Ver Ranking</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#1e3a5f' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#bdc3c7', marginBottom: 40, textAlign: 'center' },
  button: { backgroundColor: '#f39c12', paddingVertical: 18, paddingHorizontal: 50, borderRadius: 30, elevation: 5 },
  buttonText: { color: '#1e3a5f', fontSize: 20, fontWeight: 'bold' },
});

export default EndScreen;