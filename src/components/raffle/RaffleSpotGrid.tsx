'use client';

import React from 'react';
import { Button } from 'primereact/button';
import { Raffle, RaffleSpot, SpotStatus } from '@/types';

interface RaffleSpotGridProps {
  raffle: Raffle;
  onSpotStatusChange?: (raffleId: string, spotId: string, newStatus: SpotStatus) => void;
  onSpotSelect?: (spot: RaffleSpot) => void;
  isAdmin?: boolean;
  showParticipantName?: boolean;
}

export const RaffleSpotGrid: React.FC<RaffleSpotGridProps> = ({
  raffle,
  onSpotStatusChange,
  onSpotSelect,
  isAdmin = false,
  showParticipantName = false
}) => {
  const getSpotColor = (spot: RaffleSpot) => {
    if (isAdmin) {
      switch (spot.status) {
        case 'available': return 'bg-white border-2 border-gray-300 hover:border-blue-500';
        case 'reserved': return 'bg-yellow-200 border-2 border-yellow-400';
        case 'paid': return 'bg-red-200 border-2 border-red-400';
        default: return 'bg-gray-100 border-2 border-gray-300';
      }
    } else {
      switch (spot.status) {
        case 'available': return 'bg-white border-2 border-gray-300 hover:border-green-500';
        case 'reserved':
        case 'paid': return 'bg-gray-200 border-2 border-gray-400';
        default: return 'bg-gray-100 border-2 border-gray-300';
      }
    }
  };

  const getSpotTextColor = (spot: RaffleSpot) => {
    if (isAdmin) {
      switch (spot.status) {
        case 'available': return 'text-gray-700';
        case 'reserved': return 'text-yellow-800';
        case 'paid': return 'text-red-800';
        default: return 'text-gray-500';
      }
    } else {
      switch (spot.status) {
        case 'available': return 'text-gray-700';
        case 'reserved':
        case 'paid': return 'text-gray-500';
        default: return 'text-gray-400';
      }
    }
  };

  const handleSpotClick = (spot: RaffleSpot) => {
    if (spot.status === 'available' && onSpotSelect) {
      onSpotSelect(spot);
    } else if (isAdmin && onSpotStatusChange) {
      // Ciclo de estados para administradores: available -> reserved -> paid -> available
      let newStatus: SpotStatus;
      switch (spot.status) {
        case 'available': newStatus = 'reserved'; break;
        case 'reserved': newStatus = 'paid'; break;
        case 'paid': newStatus = 'available'; break;
        default: newStatus = 'available';
      }
      onSpotStatusChange(raffle.id, spot.id, newStatus);
    }
  };

  const getSpotTooltip = (spot: RaffleSpot) => {
    if (isAdmin) {
      switch (spot.status) {
        case 'available': return 'Disponible - Click para marcar como separado';
        case 'reserved': return `Separado por ${spot.participantName} - Click para marcar como pagado`;
        case 'paid': return `Pagado por ${spot.participantName} - Click para marcar como disponible`;
        default: return 'Estado desconocido';
      }
    } else {
      switch (spot.status) {
        case 'available': return 'Disponible - Click para seleccionar';
        case 'reserved':
        case 'paid': return 'No disponible';
        default: return 'Estado desconocido';
      }
    }
  };

  const getStatusIcon = (spot: RaffleSpot) => {
    if (isAdmin) {
      switch (spot.status) {
        case 'available': return 'pi pi-circle';
        case 'reserved': return 'pi pi-clock';
        case 'paid': return 'pi pi-check-circle';
        default: return 'pi pi-question-circle';
      }
    } else {
      switch (spot.status) {
        case 'available': return 'pi pi-circle';
        case 'reserved':
        case 'paid': return 'pi pi-times-circle';
        default: return 'pi pi-question-circle';
      }
    }
  };

  // Organizar puestos en filas de 10
  const spotsPerRow = 10;
  const rows = [];
  for (let i = 0; i < raffle.spots.length; i += spotsPerRow) {
    rows.push(raffle.spots.slice(i, i + spotsPerRow));
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h5 className="font-semibold">Puestos de la Rifa</h5>
        <div className="text-sm text-gray-600">
          {raffle.spots.length} puestos totales
        </div>
      </div>

      <div className="space-y-2">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2 justify-center">
            {row.map((spot) => (
              <Button
                key={spot.id}
                className={`w-12 h-12 p-0 text-sm font-semibold ${getSpotColor(spot)} ${getSpotTextColor(spot)}`}
                onClick={() => handleSpotClick(spot)}
                disabled={!isAdmin && spot.status !== 'available'}
                tooltip={getSpotTooltip(spot)}
                tooltipOptions={{ position: 'top' }}
              >
                <div className="flex flex-col items-center">
                  <span className="text-xs">{spot.number}</span>
                  <i className={`${getStatusIcon(spot)} text-xs`}></i>
                </div>
              </Button>
            ))}
            {/* Rellenar fila si es necesario */}
            {row.length < spotsPerRow && (
              Array.from({ length: spotsPerRow - row.length }).map((_, index) => (
                <div key={`empty-${index}`} className="w-12 h-12"></div>
              ))
            )}
          </div>
        ))}
      </div>

      {/* Leyenda */}
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded"></div>
          <span>Disponible</span>
        </div>
        {isAdmin && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-200 border-2 border-yellow-400 rounded"></div>
              <span>Separado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-200 border-2 border-red-400 rounded"></div>
              <span>Pagado</span>
            </div>
          </>
        )}
        {!isAdmin && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 border-2 border-gray-400 rounded"></div>
            <span>No disponible</span>
          </div>
        )}
      </div>

      {/* Información de participantes (solo para administradores) */}
      {isAdmin && showParticipantName && (
        <div className="mt-4">
          <h6 className="font-semibold mb-2">Participantes</h6>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {raffle.spots
              .filter(spot => spot.participantName)
              .map(spot => (
                <div key={spot.id} className="flex justify-between text-sm">
                  <span>Puesto {spot.number}: {spot.participantName}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    spot.status === 'reserved' ? 'bg-yellow-100 text-yellow-800' :
                    spot.status === 'paid' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {spot.status === 'reserved' ? 'Separado' :
                     spot.status === 'paid' ? 'Pagado' : 'Disponible'}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

