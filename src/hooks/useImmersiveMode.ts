import React from 'react';
import { Platform } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';
import { useFocusEffect } from '@react-navigation/native';

/**
 * Este "hook" personalizado gerencia o Modo Imersivo em telas do Android.
 * Ele esconde a barra de navegação quando a tela fica visível e
 * a restaura quando o usuário sai da tela.
 */
export const useImmersiveMode = () => {
  // O 'useFocusEffect' é um hook de navegação que executa o código
  // toda vez que a tela entra em foco (fica visível).
  useFocusEffect(
    React.useCallback(() => {
      // O modo imersivo só funciona no Android, então verificamos a plataforma primeiro.
      if (Platform.OS !== 'android') {
        return;
      }

      // Função assíncrona para ATIVAR o modo imersivo.
      const enableImmersiveMode = async () => {
        try {
          // Esconde a barra de navegação (botões de voltar, home, etc.).
          await NavigationBar.setVisibilityAsync('hidden');
          
          // Define o comportamento: a barra só aparece temporariamente se o usuário
          // deslizar o dedo a partir da borda inferior da tela.
          await NavigationBar.setBehaviorAsync('inset-swipe');

        } catch (error) {
          console.error("Erro ao ativar o modo imersivo:", error);
        }
      };

      enableImmersiveMode();

      // A função retornada pelo 'useFocusEffect' é a função de "limpeza".
      // Ela será executada automaticamente quando o usuário sair desta tela.
      return () => {
        // Função assíncrona para DESATIVAR o modo imersivo.
        const disableImmersiveMode = async () => {
          try {
            // Mostra a barra de navegação novamente.
            await NavigationBar.setVisibilityAsync('visible');
          } catch (error)
 {
            console.error("Erro ao desativar o modo imersivo:", error);
          }
        };

        disableImmersiveMode();
      };
    }, [])
  );
};