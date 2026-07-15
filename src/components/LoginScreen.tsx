import { useState, type FormEvent } from 'react';
import { User, Lock, AlertCircle } from 'lucide-react';
import type { Usuario } from '../types';
import logoPrimaryColor from '../assets/brand/logo/logo-primary-color.png';

interface LoginScreenProps {
  usuarios: Usuario[];
  onLogin: (usuario: Usuario) => void;
}

export function LoginScreen({ usuarios, onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = usuarios.find((u) => u.username === username && u.password === password);
    if (user) onLogin(user);
    else setError('Usuario o contraseña incorrectos');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue via-black to-black"></div>
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md text-center relative z-10">
        <div className="w-full flex justify-center mb-6">
          <img src={logoPrimaryColor} alt="Bonito Cielo" className="h-20 md:h-24 object-contain" />
        </div>
        <p className="text-gray-500 mb-8 font-medium">Ingresa a tu panel de control</p>
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center justify-center animate-shake">
            <AlertCircle size={16} className="mr-2" /> {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User size={20} className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Usuario"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-gray-50"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="relative">
            <Lock size={20} className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="password"
              placeholder="Contraseña"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue bg-gray-50"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-brand-blue hover:bg-brand-blueDark text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg mt-6">
            Entrar al Sistema
          </button>
        </form>
        <div className="mt-6 text-xs text-gray-400 flex flex-col items-center">
          <span>
            Datos prueba: <strong>laura</strong> / 123 (Admin) | <strong>cafeto1</strong> / 123 (Operario)
          </span>
        </div>
      </div>
    </div>
  );
}
