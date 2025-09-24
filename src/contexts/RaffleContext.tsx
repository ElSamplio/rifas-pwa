'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ref, onValue, set, push, update, get } from 'firebase/database';
import { database } from '@/lib/firebase';
import { Raffle, RaffleSpot, RaffleParticipation, SpotStatus } from '@/types';

interface RaffleContextType {
  raffles: Raffle[];
  currentRaffle: Raffle | null;
  loading: boolean;
  createRaffle: (raffleData: Omit<Raffle, 'id' | 'createdAt' | 'spots'>) => Promise<string>;
  getRaffleById: (raffleId: string) => Promise<Raffle | null>;
  joinRaffle: (raffleId: string, spotNumber: number, participantName: string, participantId?: string) => Promise<void>;
  updateSpotStatus: (raffleId: string, spotId: string, status: SpotStatus) => Promise<void>;
  subscribeToRaffle: (raffleId: string) => void;
  unsubscribeFromRaffle: () => void;
}

const RaffleContext = createContext<RaffleContextType | undefined>(undefined);

export const useRaffle = () => {
  const context = useContext(RaffleContext);
  if (context === undefined) {
    throw new Error('useRaffle must be used within a RaffleProvider');
  }
  return context;
};

export const RaffleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [raffles, setRaffles] = useState<Raffle[]>([]);
  const [currentRaffle, setCurrentRaffle] = useState<Raffle | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const rafflesRef = ref(database, 'raffles');
    const unsubscribe = onValue(rafflesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const rafflesList = Object.entries(data).map(([id, raffle]) => ({
          id,
          ...(raffle as Omit<Raffle, 'id'>)
        }));
        setRaffles(rafflesList);
      } else {
        setRaffles([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const createRaffle = async (raffleData: Omit<Raffle, 'id' | 'createdAt' | 'spots'>) => {
    const rafflesRef = ref(database, 'raffles');
    const newRaffleRef = push(rafflesRef);
    
    // Create spots array
    const spots: RaffleSpot[] = Array.from({ length: raffleData.totalSpots }, (_, index) => ({
      id: `spot-${index + 1}`,
      number: index + 1,
      status: 'available' as SpotStatus
    }));

    const raffle: Raffle = {
      ...raffleData,
      id: newRaffleRef.key!,
      createdAt: Date.now(),
      spots
    };

    await set(newRaffleRef, raffle);
    return newRaffleRef.key!;
  };

  const getRaffleById = async (raffleId: string): Promise<Raffle | null> => {
    const raffleRef = ref(database, `raffles/${raffleId}`);
    const snapshot = await get(raffleRef);
    
    if (snapshot.exists()) {
      return { id: raffleId, ...snapshot.val() };
    }
    return null;
  };

  const joinRaffle = async (raffleId: string, spotNumber: number, participantName: string, participantId?: string) => {
    const raffleRef = ref(database, `raffles/${raffleId}`);
    const snapshot = await get(raffleRef);
    
    if (!snapshot.exists()) {
      throw new Error('Raffle not found');
    }

    const raffle = snapshot.val() as Raffle;
    const spot = raffle.spots.find(s => s.number === spotNumber);
    
    if (!spot || spot.status !== 'available') {
      throw new Error('Spot not available');
    }

    const updatedSpot: RaffleSpot = {
      ...spot,
      status: 'reserved',
      participantName,
      participantId,
      reservedAt: Date.now()
    };

    const updatedSpots = raffle.spots.map(s => s.number === spotNumber ? updatedSpot : s);
    
    await update(raffleRef, {
      spots: updatedSpots
    });
  };

  const updateSpotStatus = async (raffleId: string, spotId: string, status: SpotStatus) => {
    const raffleRef = ref(database, `raffles/${raffleId}`);
    const snapshot = await get(raffleRef);
    
    if (!snapshot.exists()) {
      throw new Error('Raffle not found');
    }

    const raffle = snapshot.val() as Raffle;
    const spotIndex = raffle.spots.findIndex(s => s.id === spotId);
    
    if (spotIndex === -1) {
      throw new Error('Spot not found');
    }

    const updatedSpot: RaffleSpot = {
      ...raffle.spots[spotIndex],
      status,
      ...(status === 'paid' && { paidAt: Date.now() })
    };

    const updatedSpots = [...raffle.spots];
    updatedSpots[spotIndex] = updatedSpot;
    
    await update(raffleRef, {
      spots: updatedSpots
    });
  };

  const subscribeToRaffle = (raffleId: string) => {
    const raffleRef = ref(database, `raffles/${raffleId}`);
    const unsubscribe = onValue(raffleRef, (snapshot) => {
      if (snapshot.exists()) {
        const raffle = { id: raffleId, ...snapshot.val() } as Raffle;
        setCurrentRaffle(raffle);
      } else {
        setCurrentRaffle(null);
      }
    });

    return unsubscribe;
  };

  const unsubscribeFromRaffle = () => {
    setCurrentRaffle(null);
  };

  const value: RaffleContextType = {
    raffles,
    currentRaffle,
    loading,
    createRaffle,
    getRaffleById,
    joinRaffle,
    updateSpotStatus,
    subscribeToRaffle,
    unsubscribeFromRaffle
  };

  return (
    <RaffleContext.Provider value={value}>
      {children}
    </RaffleContext.Provider>
  );
};

