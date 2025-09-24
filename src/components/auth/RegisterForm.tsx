'use client';

import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { Message } from 'primereact/message';
import { Checkbox } from 'primereact/checkbox';
import { useAuth } from '@/contexts/AuthContext';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  onSuccess?: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin, onSuccess }) => {
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
    isAdmin: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp, signInWithGoogle, signInWithFacebook } = useAuth();

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      await signUp(formData.email, formData.password, formData.displayName);
      onSuccess?.();
    } catch (error: any) {
      setError(error.message || 'Error al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');

    try {
      await signInWithGoogle();
      onSuccess?.();
    } catch (error: any) {
      setError(error.message || 'Error al registrarse con Google');
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setLoading(true);
    setError('');

    try {
      await signInWithFacebook();
      onSuccess?.();
    } catch (error: any) {
      setError(error.message || 'Error al registrarse con Facebook');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Crear Cuenta" className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Message severity="error" text={error} className="w-full" />}
        
        <div className="field">
          <label htmlFor="displayName" className="block text-sm font-medium mb-2">
            Nombre Completo
          </label>
          <InputText
            id="displayName"
            value={formData.displayName}
            onChange={(e) => handleChange('displayName', e.target.value)}
            placeholder="Tu nombre completo"
            className="w-full"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Correo Electrónico
          </label>
          <InputText
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="tu@email.com"
            className="w-full"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            Contraseña
          </label>
          <Password
            id="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            placeholder="Mínimo 6 caracteres"
            className="w-full"
            toggleMask
            feedback={false}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
            Confirmar Contraseña
          </label>
          <Password
            id="confirmPassword"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            placeholder="Repite tu contraseña"
            className="w-full"
            toggleMask
            feedback={false}
            required
          />
        </div>

        <div className="field-checkbox">
          <Checkbox
            inputId="isAdmin"
            checked={formData.isAdmin}
            onChange={(e) => handleChange('isAdmin', e.checked)}
          />
          <label htmlFor="isAdmin" className="ml-2">
            Quiero crear rifas (Administrador)
          </label>
        </div>

        <Button
          type="submit"
          label="Crear Cuenta"
          icon="pi pi-user-plus"
          className="w-full"
          loading={loading}
        />

        <Divider />

        <div className="space-y-2">
          <Button
            type="button"
            label="Registrarse con Google"
            icon="pi pi-google"
            className="w-full p-button-outlined"
            onClick={handleGoogleSignIn}
            loading={loading}
          />
          
          <Button
            type="button"
            label="Registrarse con Facebook"
            icon="pi pi-facebook"
            className="w-full p-button-outlined"
            onClick={handleFacebookSignIn}
            loading={loading}
          />
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Inicia sesión aquí
            </button>
          </p>
        </div>
      </form>
    </Card>
  );
};

