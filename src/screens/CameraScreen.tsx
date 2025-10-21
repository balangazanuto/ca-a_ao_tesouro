import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Camera, CameraType, useCameraPermissions } from 'expo-camera'; // MUDANÇA ESTÁ NESTA LINHA
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type CameraScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Camera'>;

const CameraScreen = ({ navigation }: { navigation: CameraScreenNavigationProp }) => {
  // MUDANÇA ESTÁ NESTA LINHA
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<Camera>(null);

  // Esta parte verifica a permissão de forma mais robusta
  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Precisamos da sua permissão para usar a câmera.</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      navigation.replace('Confirmation', { photoUri: photo.uri });
    }
  };

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={CameraType.back} ref={cameraRef}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={takePicture}>
            <Text style={styles.text}>Tirar Foto</Text>
          </TouchableOpacity>
        </View>
      </Camera>
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    camera: { flex: 1 },
    buttonContainer: { flex: 1, backgroundColor: 'transparent', flexDirection: 'row', margin: 20, justifyContent: 'center', alignItems: 'flex-end' },
    button: { alignSelf: 'center', alignItems: 'center', backgroundColor: '#fff', borderRadius: 50, width: 70, height: 70, justifyContent: 'center' },
    text: { fontSize: 14, color: 'black' },
    permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    permissionText: { fontSize: 18, marginBottom: 20, textAlign: 'center' },
    permissionButton: { backgroundColor: '#3498db', padding: 15, borderRadius: 10 },
    permissionButtonText: { color: 'white', fontWeight: 'bold' }
});

export default CameraScreen;