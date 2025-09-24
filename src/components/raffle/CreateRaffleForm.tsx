'use client';

import React, { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { useAuth } from '@/contexts/AuthContext';
import { useRaffle } from '@/contexts/RaffleContext';

interface CreateRaffleFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateRaffleForm: React.FC<CreateRaffleFormProps> = ({ onClose, onSuccess }) => {
  const { user } = useAuth();
  const { createRaffle } = useRaffle();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    prize: '',
    raffleDate: null as Date | null,
    totalSpots: 100
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.title || !formData.description || !formData.prize || !formData.raffleDate) {
      setError('Todos los campos son obligatorios');
      setLoading(false);
      return;
    }

    if (formData.totalSpots < 1 || formData.totalSpots > 1000) {
      setError('El número de puestos debe estar entre 1 y 1000');
      setLoading(false);
      return;
    }

    try {
      const raffleData = {
        title: formData.title,
        description: formData.description,
        prize: formData.prize,
        raffleDate: formData.raffleDate.toISOString(),
        totalSpots: formData.totalSpots,
        adminId: user!.uid,
        adminName: user!.displayName || user!.email || 'Usuario',
        isActive: true
      };

      const raffleId = await createRaffle(raffleData);
      
      // Generar link de invitación
      const invitationLink = `${window.location.origin}?raffle=${raffleId}`;
      
      // Copiar al portapapeles
      await navigator.clipboard.writeText(invitationLink);
      
      onSuccess();
      alert(`¡Rifa creada exitosamente! El link de invitación se ha copiado al portapapeles: ${invitationLink}`);
    } catch (error: any) {
      setError(error.message || 'Error al crear la rifa');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      header="Crear Nueva Rifa"
      visible={true}
      onHide={onClose}
      style={{ width: '90vw', maxWidth: '500px' }}
      modal
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Message severity="error" text={error} className="w-full" />}
        
        <div className="field">
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Título de la Rifa *
          </label>
          <InputText
            id="title"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Ej: Rifa del iPhone 15"
            className="w-full"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Descripción *
          </label>
          <InputTextarea
            id="description"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Describe los detalles de la rifa..."
            className="w-full"
            rows={3}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="prize" className="block text-sm font-medium mb-2">
            Premio *
          </label>
          <InputText
            id="prize"
            value={formData.prize}
            onChange={(e) => handleChange('prize', e.target.value)}
            placeholder="Ej: iPhone 15 Pro Max 256GB"
            className="w-full"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="raffleDate" className="block text-sm font-medium mb-2">
            Fecha de la Rifa *
          </label>
          <Calendar
            id="raffleDate"
            value={formData.raffleDate}
            onChange={(e) => handleChange('raffleDate', e.value)}
            showTime
            hourFormat="24"
            className="w-full"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="totalSpots" className="block text-sm font-medium mb-2">
            Número de Puestos *
          </label>
          <InputNumber
            id="totalSpots"
            value={formData.totalSpots}
            onValueChange={(e) => handleChange('totalSpots', e.value)}
            min={1}
            max={1000}
            className="w-full"
            required
          />
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button
            type="button"
            label="Cancelar"
            icon="pi pi-times"
            onClick={onClose}
            className="p-button-text"
          />
          <Button
            type="submit"
            label="Crear Rifa"
            icon="pi pi-check"
            loading={loading}
          />
        </div>
      </form>
    </Dialog>
  );
};

