import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useGame } from '../context/GameContext';

type ConfirmationScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Confirmation'>;
type ConfirmationScreenRouteProp = RouteProp<RootStackParamList, 'Confirmation'>;

const ConfirmationScreen = ({ route, navigation }: { route: ConfirmationScreenRouteProp, navigation: ConfirmationScreenNavigationProp }) => {
  const { photoUri } = route.params;
  const { advanceToNextCheckpoint } = useGame();

  const handleConfirm = () => {
    const hasNext = advanceToNextCheckpoint();
    if (hasNext) {
      navigation.replace('Game');
    } else {
      navigation.replace('End');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: photoUri }} style={styles.photo} />
      <Text style={styles.title}>Confirmar checkpoint?</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button, styles.retryButton]} onPress={() => navigation.replace('Camera')}>
          <Text style={styles.buttonText}>Tentar Novamente</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={handleConfirm}>
          <Text style={styles.buttonText}>Confirmar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4f7' },
  photo: { width: '90%', height: '60%', borderRadius: 15, marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 30 },
  buttonsContainer: { flexDirection: 'row' },
  button: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 10, marginHorizontal: 10 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  retryButton: { backgroundColor: '#e74c3c' },
  confirmButton: { backgroundColor: '#2ecc71' },
});

export default ConfirmationScreen;