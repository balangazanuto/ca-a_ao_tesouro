import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

type Score = { name: string; time: number; };

const RankingScreen = () => {
  const navigation = useNavigation<any>();
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    try {
      setLoading(true);
      const scoresJSON = await AsyncStorage.getItem('@scores');
      if (scoresJSON !== null) {
        setScores(JSON.parse(scoresJSON));
      }
    } catch (e) {
      console.error("Erro ao carregar scores:", e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchScores();
    }, [])
  );

  const clearRanking = () => {
    Alert.alert(
      "Limpar Ranking",
      "Você tem certeza que quer apagar todos os scores?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sim", 
          style: "destructive", 
          onPress: async () => {
            await AsyncStorage.removeItem('@scores');
            setScores([]);
          }
        }
      ]
    );
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#f39c12" /></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ranking Local</Text>
      <FlatList
        data={scores}
        keyExtractor={(item, index) => item.name + index}
        renderItem={({ item, index }) => (
          <View style={styles.scoreItem}>
            <Text style={styles.rank}>{index + 1}</Text>
            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.time}>{item.time}s</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Ninguém jogou ainda. Seja o primeiro!</Text>}
      />
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Welcome')}>
        <Text style={styles.buttonText}>Voltar ao Início</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.clearButton} onPress={clearRanking}>
        <Text style={styles.clearButtonText}>Limpar Ranking</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e3a5f', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1e3a5f' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 20, marginTop: 40 },
  scoreItem: { flexDirection: 'row', backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: 15, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  rank: { fontSize: 20, fontWeight: 'bold', color: '#f1c40f', width: 40 },
  name: { fontSize: 18, color: '#ecf0f1', flex: 1, marginRight: 10 },
  time: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  emptyText: { color: '#7f8c8d', textAlign: 'center', marginTop: 50, fontSize: 16 },
  button: { backgroundColor: '#3498db', paddingVertical: 15, borderRadius: 30, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  clearButton: { marginTop: 15, padding: 10 },
  clearButtonText: { color: '#e74c3c', textAlign: 'center', fontSize: 14 }
});

export default RankingScreen;