import { useState, type FormEvent } from 'react';
import { UserPlus, Shield, User } from 'lucide-react';
import type { Usuario } from '../types';

interface UsuariosProps {
  usuarios: Usuario[];
  setUsuarios: (usuarios: Usuario[]) => void;
  notificar: (mensaje: string) => void;
  currentUser: Usuario;
}

interface NuevoUsuario {
  nombre: string;
  username: string;
  password: string;
  role: 'admin' | 'operario';
}

export function Usuarios({ usuarios, setUsuarios, notificar, currentUser }: UsuariosProps) {
  const [showForm, setShowForm] = useState(false);
  const [nuevoUser, setNuevoUser] = useState<NuevoUsuario>({ nombre: '', username: '', password: '', role: 'operario' });

  const registrarUsuario = (e: FormEvent) => {
    e.preventDefault();
    if (usuarios.find((u) => u.username === nuevoUser.username)) {
      alert('El nombre de usuario ya existe. Elige otro.');
      return;
    }
    setUsuarios([...usuarios, { ...nuevoUser, id: Date.now() }]);
    notificar('Usuario creado exitosamente.');
    setShowForm(false);
    setNuevoUser({ nombre: '', username: '', password: '', role: 'operario' });
  };

  const eliminarUsuario = (id: number) => {
    if (id === currentUser.id) {
      alert('No puedes eliminar tu propio usuario.');
      return;
    }
    if (window.confirm('¿Estás segura de eliminar este usuario?')) {
      setUsuarios(usuarios.filter((u) => u.id !== id));
      notificar('Usuario eliminado.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800">Gestión de Usuarios</h3>
        <button onClick={() => setShowForm(!showForm)} className="bg-brand-blue hover:bg-brand-blueDark text-white px-4 py-2 rounded-lg flex items-center transition-colors">
          <UserPlus size={18} className="md:mr-2" /> <span className="hidden md:inline">Nuevo Usuario</span>
        </button>
      </div>
      {showForm && (
        <form onSubmit={registrarUsuario} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-brand-pink grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-down">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre / Sede</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.nombre} onChange={(e) => setNuevoUser({ ...nuevoUser, nombre: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Usuario (Login)</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.username} onChange={(e) => setNuevoUser({ ...nuevoUser, username: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input type="text" required className="w-full border-gray-300 rounded-lg p-2.5 border" value={nuevoUser.password} onChange={(e) => setNuevoUser({ ...nuevoUser, password: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rol / Permisos</label>
            <select
              className="w-full border-gray-300 rounded-lg p-2.5 border"
              value={nuevoUser.role}
              onChange={(e) => setNuevoUser({ ...nuevoUser, role: e.target.value as 'admin' | 'operario' })}
            >
              <option value="operario">Operario (Solo Ventas y Traslados)</option>
              <option value="admin">Administrador (Acceso Total)</option>
            </select>
          </div>
          <div className="md:col-span-2 flex justify-end gap-2 mt-2">
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-600 font-bold py-2 px-6 rounded-lg">
              Cancelar
            </button>
            <button type="submit" className="bg-brand-orange hover:bg-brand-orangeDark text-white font-bold py-2 px-6 rounded-lg">
              Crear Acceso
            </button>
          </div>
        </form>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {usuarios.map((u) => (
          <div key={u.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-2 h-full ${u.role === 'admin' ? 'bg-brand-blue' : 'bg-brand-lilac'}`}></div>
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${u.role === 'admin' ? 'bg-brand-blue/10 text-brand-blue' : 'bg-brand-lilac/20 text-brand-lilac'}`}>
                {u.role === 'admin' ? <Shield size={24} /> : <User size={24} />}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-lg">{u.nombre}</h4>
                <p className="text-xs font-medium text-gray-500">@{u.username}</p>
              </div>
            </div>
            <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${u.role === 'admin' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-600'}`}>
                {u.role === 'admin' ? 'Administrador' : 'Operario'}
              </span>
              <button onClick={() => eliminarUsuario(u.id)} className="text-red-400 hover:text-red-600 text-sm font-medium">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
