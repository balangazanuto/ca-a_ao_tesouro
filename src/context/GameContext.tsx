import React, { createContext, useState, useContext, ReactNode } from 'react';

// --- DADOS DO JOGO COM AS COORDENADAS REAIS ---
const CHECKPOINTS_DATA = [
  { 
    name: 'Checkpoint 1: A Entrada', 
    coords: { latitude: -21.800755, longitude: -50.883953 },
    audio: require('../../assets/audio/clue1.mp3'),
    correctAnswer: 'portaria',
    writtenHint: 'Onde o controle de acesso é feito e todos são recebidos. É a primeira impressão do local.'
  },
  { 
    name: 'Checkpoint 2: O Livro', 
    coords: { latitude: -21.800272, longitude: -50.884254 },
    audio: require('../../assets/audio/clue2.mp3'),
    correctAnswer: 'leitura',
    writtenHint: 'O que se faz com um livro? A resposta é a ação de absorver conhecimento de suas páginas.'
  },
  { 
    name: 'Checkpoint 3: A Vista Alta', 
    coords: { latitude: -21.799998, longitude: -50.884800 }, 
    audio: require('../../assets/audio/clue3.mp3'),
    correctAnswer: 'instituição',
    writtenHint: 'Este local faz parte de uma grande... educacional. Qual o sinônimo para essa organização?'
  },
  { 
    name: 'Checkpoint 4: A Pátria', 
    coords: { latitude: -21.799925, longitude: -50.884512 }, 
    audio: require('../../assets/audio/clue4.mp3'),
    correctAnswer: 'pátria',
    writtenHint: 'A bandeira hasteada é o maior símbolo da nossa... amada. Qual o nome dado à nossa nação?'
  },
  { 
    name: 'Checkpoint 5: O Tereré', 
    coords: { latitude: -21.800131, longitude: -50.883589 }, 
    audio: require('../../assets/audio/clue5.mp3'),
    correctAnswer: 'descanso',
    writtenHint: 'O que as pessoas buscam neste local? É um momento para relaxar e recarregar as energias.'
  },
];

export interface CheckpointType {
  name: string;
  coords: { latitude: number; longitude: number };
  audio: any;
  correctAnswer: string;
  writtenHint: string;
}

interface GameContextType {
  currentCheckpointIndex: number;
  checkpoints: CheckpointType[];
  advanceToNextCheckpoint: () => boolean;
  resetGame: () => void;
  currentCheckpoint: CheckpointType;
  startTime: number | null;
  setStartTime: (time: number | null) => void;
  playerName: string;
  setPlayerName: (name: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [currentCheckpointIndex, setCurrentCheckpointIndex] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [playerName, setPlayerName] = useState('');

  const advanceToNextCheckpoint = () => {
    if (currentCheckpointIndex < CHECKPOINTS_DATA.length - 1) {
      setCurrentCheckpointIndex(prev => prev + 1);
      return true;
    }
    return false;
  };

  const resetGame = () => {
    setCurrentCheckpointIndex(0);
    setStartTime(null);
    setPlayerName('');
  };

  const value = {
    currentCheckpointIndex,
    checkpoints: CHECKPOINTS_DATA,
    currentCheckpoint: CHECKPOINTS_DATA[currentCheckpointIndex],
    advanceToNextCheckpoint,
    resetGame,
    startTime,
    setStartTime,
    playerName,
    setPlayerName,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) { throw new Error('useGame deve ser usado dentro de um GameProvider'); }
  return context;
};