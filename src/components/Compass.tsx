import React, { useState, useEffect } from 'react';
import { Image, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Subscription } from 'expo-modules-core';

interface CompassProps {
  bearing: number;
}

const Compass = ({ bearing }: CompassProps) => {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const subscribe = () => {
      setSubscription(
        Accelerometer.addListener(accelerometerData => {
          // Lógica simplificada: pode ser aprimorada para maior precisão
          const { x, y } = accelerometerData;
          let angle = Math.atan2(y, x) * (180 / Math.PI);
          angle = (angle + 360) % 360;
          
          // Combina a orientação do dispositivo com a direção do checkpoint
          setRotation(360 - angle + bearing);
        })
      );
      Accelerometer.setUpdateInterval(200);
    };

    subscribe();
    return () => {
      subscription?.remove();
      setSubscription(null);
    };
  }, [bearing]);

  return (
    <Image
      source={require('../../assets/icons/compass.png')} // Certifique-se de ter este ícone
      style={[styles.compass, { transform: [{ rotate: `${rotation}deg` }] }]}
    />
  );
};

const styles = StyleSheet.create({
  compass: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
});

export default Compass;