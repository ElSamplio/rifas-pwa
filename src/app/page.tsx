'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRaffle } from '@/contexts/RaffleContext';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { RaffleDashboard } from '@/components/raffle/RaffleDashboard';
import { RaffleParticipation } from '@/components/raffle/RaffleParticipation';
import { CreateRaffleForm } from '@/components/raffle/CreateRaffleForm';
import { PWAInstallPrompt } from '@/components/PWAInstallPrompt';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useSearchParams } from 'next/navigation';

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const { raffles } = useRaffle();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCreateRaffle, setShowCreateRaffle] = useState(false);
  const [raffleId, setRaffleId] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const raffleParam = searchParams.get('raffle');
    if (raffleParam) {
      setRaffleId(raffleParam);
    }
  }, [searchParams]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="pi pi-spin pi-spinner text-4xl text-blue-600"></i>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si hay un ID de rifa en la URL, mostrar la participación
  if (raffleId) {
    return <RaffleParticipation raffleId={raffleId} />;
  }

  // Si el usuario está autenticado, mostrar el dashboard
  if (user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">Rifas PWA</h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Hola, {user.displayName || user.email}
                </span>
                {user.isAdmin && (
                  <Button
                    label="Crear Rifa"
                    icon="pi pi-plus"
                    onClick={() => setShowCreateRaffle(true)}
                    className="p-button-sm"
                  />
                )}
                <Button
                  label="Cerrar Sesión"
                  icon="pi pi-sign-out"
                  onClick={() => window.location.reload()}
                  className="p-button-outlined p-button-sm"
                />
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <RaffleDashboard />
        </main>

        {showCreateRaffle && (
          <CreateRaffleForm
            onClose={() => setShowCreateRaffle(false)}
            onSuccess={() => setShowCreateRaffle(false)}
          />
        )}
      </div>
    );
  }

  // Si no está autenticado, mostrar la página de bienvenida
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sistema de Rifas en Tiempo Real
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crea y gestiona rifas de manera fácil y eficiente. 
            Los participantes pueden unirse en tiempo real y ver el estado actualizado al instante.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card title="¿Eres Administrador?" className="text-center">
            <div className="space-y-4">
              <i className="pi pi-users text-4xl text-blue-600"></i>
              <p className="text-gray-600">
                Crea rifas, invita participantes y gestiona el estado de los puestos en tiempo real.
              </p>
              <div className="space-y-2">
                <Button
                  label="Iniciar Sesión"
                  icon="pi pi-sign-in"
                  onClick={() => setShowLogin(true)}
                  className="w-full"
                />
                <Button
                  label="Crear Cuenta"
                  icon="pi pi-user-plus"
                  onClick={() => setShowRegister(true)}
                  className="w-full p-button-outlined"
                />
              </div>
            </div>
          </Card>

          <Card title="¿Eres Participante?" className="text-center">
            <div className="space-y-4">
              <i className="pi pi-ticket text-4xl text-green-600"></i>
              <p className="text-gray-600">
                Únete a rifas existentes, selecciona tu puesto y participa de forma anónima o registrada.
              </p>
              <div className="space-y-2">
                <Button
                  label="Participar Anónimamente"
                  icon="pi pi-eye"
                  onClick={() => setShowLogin(true)}
                  className="w-full p-button-success"
                />
                <Button
                  label="Registrarse"
                  icon="pi pi-user-plus"
                  onClick={() => setShowRegister(true)}
                  className="w-full p-button-outlined"
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Características Principales</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <i className="pi pi-clock text-3xl text-blue-600 mb-3"></i>
              <h3 className="font-semibold text-gray-900 mb-2">Tiempo Real</h3>
              <p className="text-sm text-gray-600">
                Actualizaciones instantáneas del estado de los puestos
              </p>
            </div>
            <div className="text-center">
              <i className="pi pi-mobile text-3xl text-green-600 mb-3"></i>
              <h3 className="font-semibold text-gray-900 mb-2">Responsive</h3>
              <p className="text-sm text-gray-600">
                Funciona perfectamente en móviles y tablets
              </p>
            </div>
            <div className="text-center">
              <i className="pi pi-shield text-3xl text-purple-600 mb-3"></i>
              <h3 className="font-semibold text-gray-900 mb-2">Seguro</h3>
              <p className="text-sm text-gray-600">
                Autenticación segura con múltiples proveedores
              </p>
            </div>
          </div>
        </div>
      </div>

      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <LoginForm
              onSwitchToRegister={() => {
                setShowLogin(false);
                setShowRegister(true);
              }}
              onSuccess={() => setShowLogin(false)}
            />
            <div className="p-4 text-center">
              <Button
                label="Cerrar"
                icon="pi pi-times"
                onClick={() => setShowLogin(false)}
                className="p-button-text"
              />
            </div>
          </div>
        </div>
      )}

      {showRegister && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <RegisterForm
              onSwitchToLogin={() => {
                setShowRegister(false);
                setShowLogin(true);
              }}
              onSuccess={() => setShowRegister(false)}
            />
            <div className="p-4 text-center">
              <Button
                label="Cerrar"
                icon="pi pi-times"
                onClick={() => setShowRegister(false)}
                className="p-button-text"
              />
            </div>
          </div>
        </div>
      )}

      <PWAInstallPrompt />
    </div>
  );
}
