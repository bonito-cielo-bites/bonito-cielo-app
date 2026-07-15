import { useState, useEffect } from 'react';
import { ShoppingBag, Package, ArrowRightLeft, BarChart3, LogOut, Users, User, CheckCircle2 } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { Ventas } from './components/Ventas';
import { Inventario } from './components/Inventario';
import { Traslados } from './components/Traslados';
import { Usuarios } from './components/Usuarios';
import { NavItem, NavItemMobile } from './components/common';
import type { Usuario, ItemInventario, Venta } from './types';

type Tab = 'dashboard' | 'ventas' | 'inventario' | 'traslados' | 'usuarios';

export default function App() {
  const [currentUser, setCurrentUser] = useState<Usuario | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('ventas');

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { id: 1, username: 'laura', password: '123', role: 'admin', nombre: 'Laura (Admin)' },
    { id: 2, username: 'cafeto1', password: '123', role: 'operario', nombre: 'Punto Cafeto' },
  ]);

  const [inventario, setInventario] = useState<ItemInventario[]>([
    { id: 1, producto: 'Minipandebonitos', presentacion: 'Familiar (50 und)', presentacionId: 'p_fam', ubicacion: 'Cafeto - Sur', lote: 'L-001', vencimiento: '2026-07-20', cantidad: 10 },
    { id: 2, producto: 'Minipandebonitos', presentacion: "Pa' compartir (25 und)", presentacionId: 'p_com', ubicacion: 'Manzanares - Sur', lote: 'L-002', vencimiento: '2026-07-25', cantidad: 15 },
    { id: 3, producto: 'Confitura Frutos Rojos', presentacion: 'Grande (140 ml)', presentacionId: 'c_140', ubicacion: 'Aranjuez - Centro', lote: 'C-001', vencimiento: '2026-08-10', cantidad: 8 },
    { id: 4, producto: 'Confitura Frutos Rojos', presentacion: 'Pequeña (105 ml)', presentacionId: 'c_105', ubicacion: 'Cafeto - Sur', lote: 'C-002', vencimiento: '2026-08-12', cantidad: 12 },
  ]);

  const [ventas, setVentas] = useState<Venta[]>([]);
  const [notificacion, setNotificacion] = useState('');

  useEffect(() => {
    if (currentUser?.role === 'admin') setActiveTab('dashboard');
    else if (currentUser?.role === 'operario') setActiveTab('ventas');
  }, [currentUser]);

  const mostrarNotificacion = (mensaje: string) => {
    setNotificacion(mensaje);
    setTimeout(() => setNotificacion(''), 3000);
  };

  if (!currentUser) {
    return <LoginScreen usuarios={usuarios} onLogin={setCurrentUser} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="flex flex-col md:flex-row h-screen font-sans overflow-hidden">
      <aside className="hidden md:flex w-64 bg-[#1a1a24] text-white flex-col shadow-xl z-20">
        <div className="p-6 flex flex-col items-center border-b border-white/10 bg-black">
          <div className="w-full flex justify-center mb-4">
            <span className="text-[#5879d8] font-bold text-3xl tracking-tighter" style={{ fontFamily: 'comic sans ms, cursive' }}>
              Bonito
              <br />
              Cielo
            </span>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full w-full justify-center">
            <User size={14} className="text-[#e2a9ef]" />
            <span className="text-sm font-medium text-gray-300 truncate">{currentUser.nombre}</span>
          </div>
        </div>

        <nav className="flex-1 py-6 overflow-y-auto">
          {isAdmin && <NavItem icon={<BarChart3 size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />}
          <NavItem icon={<ShoppingBag size={20} />} label="Ventas" active={activeTab === 'ventas'} onClick={() => setActiveTab('ventas')} />
          <NavItem icon={<Package size={20} />} label="Inventario" active={activeTab === 'inventario'} onClick={() => setActiveTab('inventario')} />
          <NavItem icon={<ArrowRightLeft size={20} />} label="Traslados" active={activeTab === 'traslados'} onClick={() => setActiveTab('traslados')} />
          {isAdmin && <NavItem icon={<Users size={20} />} label="Usuarios" active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={() => setCurrentUser(null)} className="flex items-center w-full px-4 py-2 text-white/70 hover:text-white hover:bg-red-500/20 rounded-lg transition-colors">
            <LogOut size={20} className="mr-3" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50/50 pb-20 md:pb-0 relative h-full">
        <header className="bg-white p-4 md:p-6 shadow-sm flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 capitalize">{activeTab}</h2>
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-sm text-gray-500 mr-2">
              Hola, <span className="font-bold text-[#5879d8]">{currentUser.nombre}</span>
            </div>
            <div className="hidden sm:flex items-center text-xs md:text-sm font-medium text-gray-500 bg-[#e2a9ef]/20 px-3 py-1.5 md:px-4 md:py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#5879d8] mr-2 animate-pulse"></span>
              Sincronizado
            </div>
            <button onClick={() => setCurrentUser(null)} className="md:hidden flex items-center justify-center p-2 bg-red-50 text-red-500 rounded-full shadow-sm">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-6 max-w-6xl mx-auto">
          {notificacion && (
            <div className="mb-6 bg-[#bda9e5] text-[#5879d8] font-semibold p-4 rounded-lg flex items-center shadow-md animate-fade-in-down text-sm md:text-base">
              <CheckCircle2 size={20} className="mr-2 flex-shrink-0" />
              {notificacion}
            </div>
          )}

          {activeTab === 'dashboard' && isAdmin && <Dashboard inventario={inventario} ventas={ventas} />}
          {activeTab === 'ventas' && (
            <Ventas inventario={inventario} setInventario={setInventario} ventas={ventas} setVentas={setVentas} notificar={mostrarNotificacion} vendedor={currentUser.nombre} isAdmin={isAdmin} />
          )}
          {activeTab === 'inventario' && <Inventario inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />}
          {activeTab === 'traslados' && <Traslados inventario={inventario} setInventario={setInventario} notificar={mostrarNotificacion} />}
          {activeTab === 'usuarios' && isAdmin && <Usuarios usuarios={usuarios} setUsuarios={setUsuarios} notificar={mostrarNotificacion} currentUser={currentUser} />}
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center h-16 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-20 pb-safe">
        {isAdmin && <NavItemMobile icon={<BarChart3 size={22} />} label="Inicio" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />}
        <NavItemMobile icon={<ShoppingBag size={22} />} label="Ventas" active={activeTab === 'ventas'} onClick={() => setActiveTab('ventas')} />
        <NavItemMobile icon={<Package size={22} />} label="Stock" active={activeTab === 'inventario'} onClick={() => setActiveTab('inventario')} />
        <NavItemMobile icon={<ArrowRightLeft size={22} />} label="Traslados" active={activeTab === 'traslados'} onClick={() => setActiveTab('traslados')} />
        {isAdmin && <NavItemMobile icon={<Users size={22} />} label="Usuarios" active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />}
      </nav>
    </div>
  );
}
