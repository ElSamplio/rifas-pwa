'use client';

import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Dialog } from 'primereact/dialog';
import { Message } from 'primereact/message';
import { useAuth } from '@/contexts/AuthContext';
import { useRaffle } from '@/contexts/RaffleContext';
import { RaffleSpotGrid } from './RaffleSpotGrid';
import { RaffleSpot } from '@/types';

interface RaffleParticipationProps {
  raffleId: string;
}

export const RaffleParticipation: React.FC<RaffleParticipationProps> = ({ raffleId }) => {
  const { user } = useAuth();
  const { getRaffleById, joinRaffle, subscribeToRaffle, unsubscribeFromRaffle } = useRaffle();
  const [raffle, setRaffle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showNameDialog, setShowNameDialog] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<RaffleSpot | null>(null);
  const [participantName, setParticipantName] = useState('');
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const loadRaffle = async () => {
      try {
        const raffleData = await getRaffleById(raffleId);
        if (raffleData) {
          setRaffle(raffleData);
          // Suscribirse a actualizaciones en tiempo real
          subscribeToRaffle(raffleId);
        } else {
          setError('Rifa no encontrada');
        }
      } catch (err) {
        setError('Error al cargar la rifa');
      } finally {
        setLoading(false);
      }
    };

    loadRaffle();

    return () => {
      unsubscribeFromRaffle();
    };
  }, [raffleId, getRaffleById, subscribeToRaffle, unsubscribeFromRaffle]);

  const handleSpotSelect = (spot: RaffleSpot) => {
    if (spot.status === 'available') {
      setSelectedSpot(spot);
      setShowNameDialog(true);
    }
  };

  const handleJoinRaffle = async () => {
    if (!selectedSpot || !participantName.trim()) return;

    setJoining(true);
    try {
      await joinRaffle(
        raffleId,
        selectedSpot.number,
        participantName.trim(),
        user?.uid
      );
      setShowNameDialog(false);
      setParticipantName('');
      setSelectedSpot(null);
      alert('¡Te has unido exitosamente a la rifa!');
    } catch (err: any) {
      alert(err.message || 'Error al unirse a la rifa');
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="pi pi-spin pi-spinner text-4xl text-blue-600"></i>
          <p className="mt-4 text-gray-600">Cargando rifa...</p>
        </div>
      </div>
    );
  }

  if (error || !raffle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <div className="text-center">
            <i className="pi pi-exclamation-triangle text-4xl text-red-500 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Rifa no encontrada
            </h3>
            <p className="text-gray-600 mb-4">
              {error || 'La rifa que buscas no existe o ha sido eliminada.'}
            </p>
            <Button
              label="Volver al inicio"
              icon="pi pi-home"
              onClick={() => window.location.href = '/'}
            />
          </div>
        </Card>
      </div>
    );
  }

  const availableSpots = raffle.spots.filter((spot: RaffleSpot) => spot.status === 'available').length;
  const totalSpots = raffle.spots.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                icon="pi pi-arrow-left"
                className="p-button-text mr-4"
                onClick={() => window.location.href = '/'}
                tooltip="Volver al inicio"
              />
              <h1 className="text-xl font-bold text-gray-900">Participar en Rifa</h1>
            </div>
            {user && (
              <div className="text-sm text-gray-600">
                Hola, {user.displayName || user.email}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Información de la rifa */}
          <Card>
            <div className="space-y-4">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {raffle.title}
                </h2>
                <p className="text-lg text-blue-600 font-semibold">
                  Premio: {raffle.prize}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Descripción</h4>
                  <p className="text-gray-600">{raffle.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Información</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Fecha:</strong> {new Date(raffle.raffleDate).toLocaleString('es-ES')}</p>
                    <p><strong>Administrador:</strong> {raffle.adminName}</p>
                    <p><strong>Puestos disponibles:</strong> {availableSpots} de {totalSpots}</p>
                  </div>
                </div>
              </div>

              {availableSpots === 0 && (
                <Message
                  severity="warn"
                  text="¡Esta rifa está completa! No hay puestos disponibles."
                  className="w-full"
                />
              )}
            </div>
          </Card>

          {/* Grilla de puestos */}
          <Card>
            <RaffleSpotGrid
              raffle={raffle}
              onSpotSelect={handleSpotSelect}
              isAdmin={false}
            />
          </Card>

          {/* Instrucciones */}
          <Card>
            <div className="text-center">
              <h4 className="font-semibold text-gray-900 mb-2">¿Cómo participar?</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div className="flex flex-col items-center">
                  <i className="pi pi-mouse-pointer text-2xl text-blue-600 mb-2"></i>
                  <p>1. Haz clic en un puesto disponible (blanco)</p>
                </div>
                <div className="flex flex-col items-center">
                  <i className="pi pi-pencil text-2xl text-green-600 mb-2"></i>
                  <p>2. Ingresa tu nombre para participar</p>
                </div>
                <div className="flex flex-col items-center">
                  <i className="pi pi-check text-2xl text-purple-600 mb-2"></i>
                  <p>3. ¡Listo! Tu puesto estará separado</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>

      {/* Dialog para ingresar nombre */}
      <Dialog
        header="Participar en la Rifa"
        visible={showNameDialog}
        onHide={() => {
          setShowNameDialog(false);
          setParticipantName('');
          setSelectedSpot(null);
        }}
        style={{ width: '90vw', maxWidth: '400px' }}
        modal
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Has seleccionado el puesto <strong>#{selectedSpot?.number}</strong>.
            Ingresa tu nombre para participar:
          </p>

          <div className="field">
            <label htmlFor="participantName" className="block text-sm font-medium mb-2">
              Tu Nombre *
            </label>
            <InputText
              id="participantName"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder="Ingresa tu nombre completo"
              className="w-full"
              autoFocus
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              label="Cancelar"
              icon="pi pi-times"
              onClick={() => {
                setShowNameDialog(false);
                setParticipantName('');
                setSelectedSpot(null);
              }}
              className="p-button-text"
            />
            <Button
              label="Participar"
              icon="pi pi-check"
              onClick={handleJoinRaffle}
              loading={joining}
              disabled={!participantName.trim()}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

