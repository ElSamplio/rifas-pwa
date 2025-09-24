'use client';

import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';
import { Message } from 'primereact/message';
import { useAuth } from '@/contexts/AuthContext';

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signInWithGoogle, signInWithFacebook } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signIn(email, password);
      onSuccess?.();
    } catch (error: unknown) {
      setError(error.message || 'Error al iniciar sesión');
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
    } catch (error: unknown) {
      setError(error.message || 'Error al iniciar sesión con Google');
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
    } catch (error: unknown) {
      setError(error.message || 'Error al iniciar sesión con Facebook');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Iniciar Sesión" className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Message severity="error" text={error} className="w-full" />}
        
        <div className="field">
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Correo Electrónico
          </label>
          <InputText
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            className="w-full"
            toggleMask
            feedback={false}
            required
          />
        </div>

        <Button
          type="submit"
          label="Iniciar Sesión"
          icon="pi pi-sign-in"
          className="w-full"
          loading={loading}
        />

        <Divider />

        <div className="space-y-2">
          <Button
            type="button"
            label="Continuar con Google"
            icon="pi pi-google"
            className="w-full p-button-outlined"
            onClick={handleGoogleSignIn}
            loading={loading}
          />
          
          <Button
            type="button"
            label="Continuar con Facebook"
            icon="pi pi-facebook"
            className="w-full p-button-outlined"
            onClick={handleFacebookSignIn}
            loading={loading}
          />
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿No tienes cuenta?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Regístrate aquí
            </button>
          </p>
        </div>
      </form>
    </Card>
  );
};
