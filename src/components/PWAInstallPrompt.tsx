'use client';

import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('PWA instalada');
    } else {
      console.log('Instalación de PWA cancelada');
    }
    
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
  };

  if (!showInstallPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm">
      <Card className="shadow-lg">
        <div className="flex items-start space-x-3">
          <i className="pi pi-download text-2xl text-blue-600 mt-1"></i>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">
              Instalar Rifas PWA
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Instala la aplicación para acceder más rápido y usar offline.
            </p>
            <div className="flex space-x-2">
              <Button
                label="Instalar"
                icon="pi pi-download"
                size="small"
                onClick={handleInstallClick}
              />
              <Button
                label="Ahora no"
                icon="pi pi-times"
                size="small"
                className="p-button-text"
                onClick={handleDismiss}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

