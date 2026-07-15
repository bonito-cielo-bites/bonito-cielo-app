import { useState, type FormEvent } from 'react';
import { ShoppingBag, UserCircle2, Phone, MessageSquare, XCircle } from 'lucide-react';
import { CATALOGO, PUNTOS_DISTRIBUCION, MEDIOS_PAGO } from '../config/catalogo';
import type { ItemInventario, Venta } from '../types';

interface VentasProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  ventas: Venta[];
  setVentas: (ventas: Venta[]) => void;
  notificar: (mensaje: string) => void;
  vendedor: string;
  isAdmin: boolean;
}

export function Ventas({ inventario, setInventario, ventas, setVentas, notificar, vendedor, isAdmin }: VentasProps) {
  const [ubicacion, setUbicacion] = useState(PUNTOS_DISTRIBUCION[0]);
  const [productoCat, setProductoCat] = useState<'pandebonos' | 'confitura'>('pandebonos');
  const [presentacionSel, setPresentacionSel] = useState(CATALOGO.pandebonos.presentaciones[0].id);
  const [cantidad, setCantidad] = useState(1);
  const [medioPago, setMedioPago] = useState(MEDIOS_PAGO[0]);
  const [clienteNombre, setClienteNombre] = useState('');
  const [clienteTelefono, setClienteTelefono] = useState('');
  const [clienteNotas, setClienteNotas] = useState('');

  const getPrecio = () => {
    const pres = CATALOGO[productoCat].presentaciones.find((p) => p.id === presentacionSel);
    return pres ? pres.precio : 0;
  };

  const procesarVenta = (e: FormEvent) => {
    e.preventDefault();
    if (cantidad < 1) {
      alert('La cantidad debe ser al menos 1.');
      return;
    }
    const prod = CATALOGO[productoCat];
    const pres = prod.presentaciones.find((p) => p.id === presentacionSel)!;
    const lotesDisponibles = inventario
      .filter((i) => i.ubicacion === ubicacion && i.presentacionId === presentacionSel && i.cantidad > 0)
      .sort((a, b) => new Date(a.vencimiento).getTime() - new Date(b.vencimiento).getTime());
    const totalDisponible = lotesDisponibles.reduce((acc, i) => acc + i.cantidad, 0);

    if (cantidad > totalDisponible) {
      alert(`No hay suficiente inventario en ${ubicacion}. Disponibles: ${totalDisponible}`);
      return;
    }

    let cantidadRestante = cantidad;
    const nuevoInventario = [...inventario];
    const lotesAfectados: { idLote: number; cantidadDevolver: number }[] = [];

    lotesDisponibles.forEach((lote) => {
      if (cantidadRestante <= 0) return;
      const idx = nuevoInventario.findIndex((i) => i.id === lote.id);
      let cantDescontada = 0;
      if (nuevoInventario[idx].cantidad >= cantidadRestante) {
        cantDescontada = cantidadRestante;
        nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: nuevoInventario[idx].cantidad - cantidadRestante };
        cantidadRestante = 0;
      } else {
        cantDescontada = nuevoInventario[idx].cantidad;
        cantidadRestante -= nuevoInventario[idx].cantidad;
        nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: 0 };
      }
      lotesAfectados.push({ idLote: lote.id, cantidadDevolver: cantDescontada });
    });

    setInventario(nuevoInventario);
    setVentas([
      {
        id: Date.now(),
        fecha: new Date().toISOString(),
        producto: prod.nombre,
        presentacion: pres.nombre,
        ubicacion,
        cantidad,
        precioUnitario: pres.precio,
        total: pres.precio * cantidad,
        medioPago,
        vendedor,
        lotesAfectados,
        cliente: clienteNombre || null,
        telefono: clienteTelefono || null,
        notas: clienteNotas || null,
      },
      ...ventas,
    ]);
    notificar('Venta registrada aplicando PEPS');
    setCantidad(1);
    setClienteNombre('');
    setClienteTelefono('');
    setClienteNotas('');
  };

  const anularVenta = (idVenta: number) => {
    if (!window.confirm('¿Estás seguro de anular esta venta? El inventario será devuelto al sistema.')) return;
    const venta = ventas.find((v) => v.id === idVenta)!;
    const nuevoInventario = [...inventario];
    venta.lotesAfectados.forEach((afectado) => {
      const idx = nuevoInventario.findIndex((i) => i.id === afectado.idLote);
      if (idx !== -1) nuevoInventario[idx] = { ...nuevoInventario[idx], cantidad: nuevoInventario[idx].cantidad + afectado.cantidadDevolver };
    });
    setInventario(nuevoInventario);
    setVentas(ventas.filter((v) => v.id !== idVenta));
    notificar('Venta anulada e inventario restaurado.');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 md:p-6 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-xl font-bold text-brand-blue flex items-center">
            <ShoppingBag size={24} className="mr-2" /> Nueva Venta
          </h3>
        </div>
        <form onSubmit={procesarVenta} className="p-5 md:p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <span className="w-6 h-6 rounded-full bg-brand-blue text-white flex items-center justify-center text-xs font-bold mr-2">1</span>
              <h4 className="font-bold text-gray-700">Selección de Producto</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Punto de Venta Actual</label>
                <select className="w-full border-gray-300 rounded-lg p-2.5 bg-white border focus:ring-brand-blue shadow-sm" value={ubicacion} onChange={(e) => setUbicacion(e.target.value)}>
                  {PUNTOS_DISTRIBUCION.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Categoría de Producto</label>
                <select
                  className="w-full border-gray-300 rounded-lg p-2.5 bg-white border focus:ring-brand-blue shadow-sm font-bold text-brand-blue"
                  value={productoCat}
                  onChange={(e) => {
                    const cat = e.target.value as 'pandebonos' | 'confitura';
                    setProductoCat(cat);
                    setPresentacionSel(CATALOGO[cat].presentaciones[0].id);
                  }}
                >
                  <option value="pandebonos">Minipandebonitos</option>
                  <option value="confitura">Confitura de Frutos Rojos</option>
                </select>
              </div>
            </div>
            <div className="pt-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tamaño / Presentación</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CATALOGO[productoCat].presentaciones.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPresentacionSel(p.id)}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-full ${presentacionSel === p.id ? 'border-brand-blue bg-brand-blue/5 ring-2 ring-brand-blue/30 shadow-md' : 'border-gray-200 bg-white hover:border-brand-lilac hover:bg-gray-50'}`}
                  >
                    <div className="font-bold text-gray-800 text-[15px] leading-tight mb-2">{p.nombre}</div>
                    <div className="text-brand-orange font-black text-xl mt-auto">${p.precio.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 mt-2">Cantidad (Unidades)</label>
              <input
                type="number"
                min={1}
                className="w-full md:w-1/3 border-gray-300 rounded-lg p-2.5 bg-white border shadow-sm font-bold text-lg"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              />
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="space-y-4 bg-brand-pink/5 p-5 rounded-xl border border-brand-pink/30">
            <div className="flex items-center mb-2 justify-between">
              <div className="flex items-center">
                <span className="w-6 h-6 rounded-full bg-brand-lilac text-white flex items-center justify-center text-xs font-bold mr-2">2</span>
                <h4 className="font-bold text-brand-blue">
                  Datos del Cliente <span className="text-gray-400 font-normal text-xs ml-1">(Opcional para CRM)</span>
                </h4>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <UserCircle2 size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nombre y/o Apellido"
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm"
                  value={clienteNombre}
                  onChange={(e) => setClienteNombre(e.target.value)}
                />
              </div>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Teléfono / WhatsApp"
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm"
                  value={clienteTelefono}
                  onChange={(e) => setClienteTelefono(e.target.value)}
                />
              </div>
              <div className="md:col-span-2 relative">
                <MessageSquare size={18} className="absolute left-3 top-3 text-gray-400" />
                <textarea
                  placeholder="Observaciones, gustos o preferencias..."
                  rows={2}
                  className="w-full pl-9 pr-3 py-2.5 border-gray-300 rounded-lg bg-white border text-sm resize-none"
                  value={clienteNotas}
                  onChange={(e) => setClienteNotas(e.target.value)}
                />
              </div>
            </div>
          </div>
          <hr className="border-gray-100" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 items-center">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Medio de Pago</label>
              <div className="flex gap-2">
                {MEDIOS_PAGO.map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => setMedioPago(m)}
                    className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-lg border transition-all ${medioPago === m ? 'bg-brand-blue text-white border-brand-blue shadow-md scale-[1.02]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-brand-lilac/20 p-5 rounded-xl flex flex-col justify-center items-end border border-brand-lilac">
              <span className="text-sm text-gray-600 font-semibold mb-1">Total a cobrar:</span>
              <span className="text-4xl font-black text-brand-blue">${(getPrecio() * cantidad).toLocaleString()}</span>
            </div>
          </div>
          <button type="submit" className="w-full bg-brand-orange hover:bg-brand-orangeDark text-white font-bold py-4 rounded-xl transition-colors text-lg flex justify-center items-center shadow-lg mt-4">
            <ShoppingBag size={20} className="mr-2" /> Confirmar e Imprimir Venta
          </button>
        </form>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[700px] xl:h-auto overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-lg font-bold text-gray-800">Historial de Ventas Hoy</h3>
          <p className="text-xs text-gray-500 mt-1">Últimas transacciones registradas</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30">
          {ventas.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-gray-400">
              <ShoppingBag size={40} className="mb-2 opacity-20" />
              <p className="text-sm">Aún no hay ventas.</p>
            </div>
          ) : (
            ventas.map((v) => (
              <div key={v.id} className="p-4 border-l-4 border-brand-blue bg-white rounded-r-lg shadow-sm text-sm relative group">
                {isAdmin && (
                  <button onClick={() => anularVenta(v.id)} className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition-colors" title="Anular venta y devolver unidades">
                    <XCircle size={16} />
                  </button>
                )}
                <div className="font-bold text-gray-800 mb-1 pr-6 flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <span className="mb-1 sm:mb-0">
                    <span className="text-brand-blue mr-1">{v.cantidad}x</span> {v.producto} - {v.presentacion}
                  </span>
                  <span className="text-brand-orange text-base">${v.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end text-gray-500 mt-2 mb-2 pb-2 border-b border-gray-50">
                  <div>
                    <p className="text-xs font-semibold text-gray-600">{v.ubicacion}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-50 border border-gray-200 rounded text-[10px] uppercase font-bold text-brand-blue">{v.medioPago}</span>
                </div>
                {(v.cliente || v.telefono || v.notas) && (
                  <div className="bg-brand-lilac/10 p-2.5 rounded-lg text-xs text-gray-600 mt-2 border border-brand-lilac/20">
                    {v.cliente && (
                      <div className="flex items-center mb-1 font-semibold text-gray-700">
                        <UserCircle2 size={14} className="mr-1.5 text-brand-lilac" /> {v.cliente}{' '}
                        {v.telefono && <span className="font-normal text-gray-500 ml-1">({v.telefono})</span>}
                      </div>
                    )}
                    {v.notas && (
                      <div className="flex items-start italic text-gray-600 mt-1.5">
                        <MessageSquare size={14} className="mr-1.5 mt-0.5 text-gray-400 shrink-0" /> "{v.notas}"
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
