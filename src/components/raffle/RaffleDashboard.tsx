'use client';

import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { RaffleSpotGrid } from './RaffleSpotGrid';
import { useAuth } from '@/contexts/AuthContext';
import { useRaffle } from '@/contexts/RaffleContext';
import { Raffle, SpotStatus } from '@/types';

export const RaffleDashboard: React.FC = () => {
  const { user } = useAuth();
  const { raffles, updateSpotStatus } = useRaffle();
  const [selectedRaffle, setSelectedRaffle] = useState<Raffle | null>(null);
  const [showRaffleDetails, setShowRaffleDetails] = useState(false);

  const userRaffles = raffles.filter(raffle => 
    user?.isAdmin ? raffle.adminId === user.uid : true
  );

  const getStatusSeverity = (status: SpotStatus) => {
    switch (status) {
      case 'available': return 'success';
      case 'reserved': return 'warning';
      case 'paid': return 'danger';
      default: return 'info';
    }
  };

  const getStatusLabel = (status: SpotStatus) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'reserved': return 'Separado';
      case 'paid': return 'Pagado';
      default: return 'Desconocido';
    }
  };

  const handleSpotStatusChange = async (raffleId: string, spotId: string, newStatus: SpotStatus) => {
    try {
      await updateSpotStatus(raffleId, spotId, newStatus);
    } catch (error) {
      console.error('Error updating spot status:', error);
    }
  };

  const copyInvitationLink = (raffleId: string) => {
    const link = `${window.location.origin}?raffle=${raffleId}`;
    navigator.clipboard.writeText(link);
    alert('Link copiado al portapapeles');
  };

  const raffleTitleTemplate = (raffle: Raffle) => (
    <div>
      <div className="font-semibold">{raffle.title}</div>
      <div className="text-sm text-gray-600">{raffle.prize}</div>
    </div>
  );

  const raffleDateTemplate = (raffle: Raffle) => (
    <div>
      <div>{new Date(raffle.raffleDate).toLocaleDateString('es-ES')}</div>
      <div className="text-sm text-gray-600">
        {new Date(raffle.raffleDate).toLocaleTimeString('es-ES')}
      </div>
    </div>
  );

  const raffleStatsTemplate = (raffle: Raffle) => {
    const totalSpots = raffle.spots.length;
    const reservedSpots = raffle.spots.filter(spot => spot.status === 'reserved').length;
    const paidSpots = raffle.spots.filter(spot => spot.status === 'paid').length;
    const availableSpots = totalSpots - reservedSpots - paidSpots;

    return (
      <div className="text-sm">
        <div>Total: {totalSpots}</div>
        <div className="text-green-600">Disponibles: {availableSpots}</div>
        <div className="text-yellow-600">Separados: {reservedSpots}</div>
        <div className="text-red-600">Pagados: {paidSpots}</div>
      </div>
    );
  };

  const raffleActionsTemplate = (raffle: Raffle) => (
    <div className="flex space-x-2">
      <Button
        icon="pi pi-eye"
        className="p-button-sm p-button-outlined"
        onClick={() => {
          setSelectedRaffle(raffle);
          setShowRaffleDetails(true);
        }}
        tooltip="Ver detalles"
      />
      <Button
        icon="pi pi-copy"
        className="p-button-sm p-button-outlined"
        onClick={() => copyInvitationLink(raffle.id)}
        tooltip="Copiar link de invitación"
      />
    </div>
  );

  if (userRaffles.length === 0) {
    return (
      <div className="text-center py-12">
        <i className="pi pi-ticket text-6xl text-gray-400 mb-4"></i>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          {user?.isAdmin ? 'No tienes rifas creadas' : 'No hay rifas disponibles'}
        </h3>
        <p className="text-gray-500">
          {user?.isAdmin 
            ? 'Crea tu primera rifa para comenzar'
            : 'Las rifas aparecerán aquí cuando estén disponibles'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {user?.isAdmin ? 'Mis Rifas' : 'Rifas Disponibles'}
        </h2>
        <div className="text-sm text-gray-600">
          {userRaffles.length} rifa{userRaffles.length !== 1 ? 's' : ''}
        </div>
      </div>

      <DataTable
        value={userRaffles}
        paginator
        rows={5}
        rowsPerPageOptions={[5, 10, 20]}
        className="p-datatable-sm"
        emptyMessage="No hay rifas disponibles"
      >
        <Column
          field="title"
          header="Rifa"
          body={raffleTitleTemplate}
          sortable
        />
        <Column
          field="raffleDate"
          header="Fecha"
          body={raffleDateTemplate}
          sortable
        />
        <Column
          field="spots"
          header="Estadísticas"
          body={raffleStatsTemplate}
        />
        <Column
          field="isActive"
          header="Estado"
          body={(raffle: Raffle) => (
            <Tag
              value={raffle.isActive ? 'Activa' : 'Inactiva'}
              severity={raffle.isActive ? 'success' : 'danger'}
            />
          )}
        />
        <Column
          header="Acciones"
          body={raffleActionsTemplate}
          style={{ width: '120px' }}
        />
      </DataTable>

      <Dialog
        header={`Detalles de la Rifa: ${selectedRaffle?.title}`}
        visible={showRaffleDetails}
        onHide={() => setShowRaffleDetails(false)}
        style={{ width: '90vw', maxWidth: '800px' }}
        modal
      >
        {selectedRaffle && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Información General</h4>
                <p><strong>Premio:</strong> {selectedRaffle.prize}</p>
                <p><strong>Descripción:</strong> {selectedRaffle.description}</p>
                <p><strong>Fecha:</strong> {new Date(selectedRaffle.raffleDate).toLocaleString('es-ES')}</p>
                <p><strong>Administrador:</strong> {selectedRaffle.adminName}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Estadísticas</h4>
                {raffleStatsTemplate(selectedRaffle)}
              </div>
            </div>

            {user?.isAdmin && (
              <div>
                <h4 className="font-semibold mb-4">Gestión de Puestos</h4>
                <RaffleSpotGrid
                  raffle={selectedRaffle}
                  onSpotStatusChange={handleSpotStatusChange}
                  isAdmin={true}
                />
              </div>
            )}
          </div>
        )}
      </Dialog>
    </div>
  );
};

