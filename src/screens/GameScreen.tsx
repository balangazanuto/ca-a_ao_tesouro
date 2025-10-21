import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import { Audio } from 'expo-av';
import { useGame } from '../context/GameContext';
import { getDistance, getBearing } from '../utils/geo';
import Compass from '../components/Compass';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useImmersiveMode } from '../hooks/useImmersiveMode';

type GameScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Game'>;

const GameScreen = ({ navigation }: { navigation: GameScreenNavigationProp }) => {
  useImmersiveMode();

  const { currentCheckpoint, advanceToNextCheckpoint, startTime, currentCheckpointIndex, checkpoints } = useGame();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [distance, setDistance] = useState(Infinity);
  const [bearing, setBearing] = useState(0);
  const mapViewRef = useRef<MapView>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [sound, setSound] = useState<Audio.Sound>();

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const requestPermissions = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') { Alert.alert('Permissão Negada', 'A permissão de localização é necessária.'); return; }
      const locationSubscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 1000, distanceInterval: 1 },
        (newLocation) => {
          setLocation(newLocation);
          const dist = getDistance(newLocation.coords, currentCheckpoint.coords);
          const bear = getBearing(newLocation.coords.latitude, newLocation.coords.longitude, currentCheckpoint.coords.latitude, currentCheckpoint.coords.longitude);
          setDistance(dist);
          setBearing(bear);
          if (!modalVisible) {
            mapViewRef.current?.animateToRegion({ latitude: newLocation.coords.latitude, longitude: newLocation.coords.longitude, latitudeDelta: 0.002, longitudeDelta: 0.002 }, 500);
          }
        }
      );
      return () => { locationSubscription.remove(); };
    };
    requestPermissions();
  }, [currentCheckpoint, modalVisible]);

  useEffect(() => {
    return sound ? () => { sound.unloadAsync(); } : undefined;
  }, [sound]);

  const showHint = async () => {
    try {
      const { sound: newSound } = await Audio.Sound.createAsync(currentCheckpoint.audio);
      setSound(newSound);
      await newSound.playAsync();
    } catch (error) { Alert.alert("Erro de Áudio", "Não foi possível carregar a pista de áudio."); }
    const hintMessage = `${currentCheckpoint.writtenHint}\n\nCoordenadas Próximas:\nLat: ${currentCheckpoint.coords.latitude.toFixed(4)}\nLon: ${currentCheckpoint.coords.longitude.toFixed(4)}`;
    Alert.alert("Pista", hintMessage, [{ text: "Entendi" }]);
  };

  const handleOpenModal = () => { setUserAnswer(''); setModalVisible(true); };

  const handleValidateAnswer = async () => {
    if (userAnswer.trim().toLowerCase() === currentCheckpoint.correctAnswer.toLowerCase()) {
      if (currentCheckpointIndex === checkpoints.length - 1) {
        setModalVisible(false);
        const endTime = Date.now();
        const durationInSeconds = Math.round((endTime - (startTime || endTime)) / 1000);

        try {
          // LÊ O NOME DIRETAMENTE DO ARMAZENAMENTO LOCAL
          const playerNameFromStorage = await AsyncStorage.getItem('@playerName');
          const finalPlayerName = playerNameFromStorage || "Anônimo";
          
          const existingScores = await AsyncStorage.getItem('@scores');
          const scores = existingScores ? JSON.parse(existingScores) : [];
          scores.push({ name: finalPlayerName, time: durationInSeconds });
          scores.sort((a: any, b: any) => a.time - b.time);
          await AsyncStorage.setItem('@scores', JSON.stringify(scores.slice(0, 20)));

          Alert.alert(
            "Você Venceu!",
            `Parabéns, ${finalPlayerName}! Seu tempo foi de ${durationInSeconds} segundos.`,
            [{ text: "Ver Ranking", onPress: () => navigation.replace('End') }]
          );

        } catch (e) {
          console.error("Erro ao ler/salvar o score:", e);
          // Alerta de fallback caso algo dê errado
          Alert.alert("Você Venceu!", `Seu tempo foi de ${durationInSeconds} segundos.`, [{ text: "Ver Ranking", onPress: () => navigation.replace('End') }]);
        }
      } else {
        setModalVisible(false);
        Alert.alert("Correto!", "Vamos para o próximo checkpoint!");
        advanceToNextCheckpoint();
      }
    } else {
      Alert.alert("Incorreto", "Tente novamente.");
    }
  };

  return (
    <View style={styles.container}>
      {location ? (
        <MapView ref={mapViewRef} style={StyleSheet.absoluteFill} initialRegion={{ latitude: location.coords.latitude, longitude: location.coords.longitude, latitudeDelta: 0.005, longitudeDelta: 0.005 }} showsUserLocation>
          <Marker coordinate={currentCheckpoint.coords} title={currentCheckpoint.name} pinColor="gold" />
          <Polyline coordinates={[location.coords, currentCheckpoint.coords]} strokeColor="#3498db" strokeWidth={4} />
        </MapView>
      ) : (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Procurando sinal de GPS...</Text>
        </View>
      )}
      {location && (
        <View style={styles.coordsContainer}>
          <Text style={styles.coordsTitle}>Sua Posição:</Text>
          <Text style={styles.coordsText}>Lat: {location.coords.latitude.toFixed(6)}</Text>
          <Text style={styles.coordsText}>Lon: {location.coords.longitude.toFixed(6)}</Text>
          <View style={styles.divider} />
          <Text style={styles.coordsTitle}>Destino:</Text>
          <Text style={styles.coordsText}>Lat: {currentCheckpoint.coords.latitude.toFixed(6)}</Text>
          <Text style={styles.coordsText}>Lon: {currentCheckpoint.coords.longitude.toFixed(6)}</Text>
        </View>
      )}
      <View style={styles.hud}>
        <Text style={styles.checkpointName}>{currentCheckpoint.name}</Text>
        <Text style={styles.distanceText}>{distance === Infinity ? "Calculando..." : (distance > 1000 ? `${(distance / 1000).toFixed(1)} km` : `${distance.toFixed(0)} metros`)}</Text>
        <Compass bearing={bearing} />
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={[styles.button, styles.hintButton]} onPress={showHint}><Text style={styles.buttonText}>🔍 Obter Dica</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={handleOpenModal}><Text style={styles.buttonText}>📝 Responder</Text></TouchableOpacity>
        </View>
      </View>
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Desafio do Local</Text>
            <Text style={styles.modalText}>Observe o local e digite a característica correta:</Text>
            <TextInput style={styles.input} onChangeText={setUserAnswer} value={userAnswer} placeholder="Digite sua resposta aqui..." placeholderTextColor="#999" autoCapitalize="none" />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}><Text style={styles.buttonText}>Cancelar</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.submitButton]} onPress={handleValidateAnswer}><Text style={styles.buttonText}>Verificar</Text></TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#2c3e50' },
  loadingText: { fontSize: 18, color: 'white' },
  coordsContainer: { position: 'absolute', top: 60, left: 15, backgroundColor: 'rgba(0, 0, 0, 0.7)', padding: 10, borderRadius: 8, elevation: 10, zIndex: 10 },
  coordsTitle: { color: '#f1c40f', fontSize: 13, fontWeight: 'bold', marginBottom: 2 },
  coordsText: { color: 'white', fontSize: 12 },
  divider: { height: 1, backgroundColor: 'rgba(255, 255, 255, 0.2)', marginVertical: 5 },
  hud: { position: 'absolute', bottom: 30, left: 15, right: 15, backgroundColor: 'rgba(44, 62, 80, 0.95)', borderRadius: 20, padding: 20, alignItems: 'center', elevation: 10, zIndex: 10 },
  checkpointName: { fontSize: 20, fontWeight: 'bold', color: '#ecf0f1', marginBottom: 5 },
  distanceText: { fontSize: 16, marginBottom: 10, color: '#f1c40f', fontWeight: 'bold' },
  buttonsContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 15 },
  button: { paddingVertical: 15, borderRadius: 10, elevation: 3, flex: 1, marginHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  hintButton: { backgroundColor: '#e67e22' },
  actionButton: { backgroundColor: '#27ae60' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalView: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#2c3e50' },
  modalText: { marginBottom: 15, textAlign: 'center', color: '#555' },
  input: { height: 50, width: '100%', borderColor: '#bdc3c7', borderWidth: 2, borderRadius: 10, paddingHorizontal: 15, marginBottom: 20, fontSize: 16, color: '#2c3e50' },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  modalButton: { borderRadius: 10, padding: 12, elevation: 2, width: '48%', alignItems: 'center' },
  cancelButton: { backgroundColor: '#e74c3c' },
  submitButton: { backgroundColor: '#2ecc71' },
});

export default GameScreen;