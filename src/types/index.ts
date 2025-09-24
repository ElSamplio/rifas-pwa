export interface User {
  uid: string;
  email?: string;
  displayName?: string;
  phoneNumber?: string;
  photoURL?: string;
  isAdmin?: boolean;
  createdAt: number;
}

export interface Raffle {
  id: string;
  title: string;
  description: string;
  prize: string;
  raffleDate: string;
  totalSpots: number;
  adminId: string;
  adminName: string;
  createdAt: number;
  isActive: boolean;
  spots: RaffleSpot[];
}

export interface RaffleSpot {
  id: string;
  number: number;
  status: 'available' | 'reserved' | 'paid';
  participantName?: string;
  participantId?: string;
  reservedAt?: number;
  paidAt?: number;
}

export interface RaffleParticipation {
  raffleId: string;
  spotId: string;
  participantName: string;
  participantId?: string;
  status: 'reserved' | 'paid';
  timestamp: number;
}

export type UserRole = 'admin' | 'participant' | 'anonymous';
export type SpotStatus = 'available' | 'reserved' | 'paid';

