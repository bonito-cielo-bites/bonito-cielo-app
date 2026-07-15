import { useState, type FormEvent } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { PUNTOS_DISTRIBUCION } from '../config/catalogo';
import type { ItemInventario } from '../types';

interface TrasladosProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  notificar: (mensaje: string) => void;
}

export function Traslados({ inventario, setInventario, notificar }: TrasladosProps) {
  const [loteSel, setLoteSel] = useState('');
  const [destino, setDestino] = useState(PUNTOS_DISTRIBUCION[1]);
  const [cantidad, setCantidad] = useState(1);

  const lotesDisponibles = inventario.filter((i) => i.cantidad > 0);
  const loteSeleccionado = lotesDisponibles.find((i) => i.id === Number(loteSel));

  const procesarTraslado = (e: FormEvent) => {
    e.preventDefault();
    if (!loteSeleccionado) return;
    if (loteSeleccionado.ubicacion === destino) {
      alert('El destino debe ser diferente a la sede actual.');
      return;
    }
    if (cantidad > loteSeleccionado.cantidad) {
      alert('No hay suficientes unidades para trasladar.');
      return;
    }
    const nuevoInventario = [...inventario];
    const idxOrigen = nuevoInventario.findIndex((i) => i.id === loteSeleccionado.id);
    nuevoInventario[idxOrigen] = { ...nuevoInventario[idxOrigen], cantidad: nuevoInventario[idxOrigen].cantidad - cantidad };
    nuevoInventario.push({ ...loteSeleccionado, id: Date.now(), ubicacion: destino, cantidad });
    setInventario(nuevoInventario);
    notificar(`Trasladadas ${cantidad} unds a ${destino}`);
    setLoteSel('');
    setCantidad(1);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
        <div className="w-12 h-12 rounded-full bg-white border-2 border-brand-lilac flex items-center justify-center text-brand-blue mb-4 sm:mb-0 sm:mr-4 shrink-0 shadow-sm">
          <ArrowRightLeft size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Movimiento de Inventario</h3>
          <p className="text-sm text-gray-500 mt-1">Mueve productos entre sedes conservando el lote y vencimiento.</p>
        </div>
      </div>
      <form onSubmit={procesarTraslado} className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">1. Selecciona lo que vas a enviar:</label>
          <select className="w-full border-gray-300 rounded-xl p-3.5 bg-gray-50 border" value={loteSel} onChange={(e) => setLoteSel(e.target.value)} required>
            <option value="" disabled>
              Elige el producto y lote...
            </option>
            {lotesDisponibles.map((lote) => (
              <option key={lote.id} value={lote.id}>
                {lote.ubicacion} ➔ {lote.producto} ({lote.presentacion}) | Disp: {lote.cantidad} unds
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-brand-blue/5 p-5 rounded-xl border border-brand-blue/20">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">2. Cantidad a enviar:</label>
            <input
              type="number"
              min={1}
              max={loteSeleccionado ? loteSeleccionado.cantidad : 999}
              className="w-full border-gray-300 rounded-xl p-3.5 bg-white border"
              value={cantidad}
              onChange={(e) => setCantidad(Number(e.target.value))}
              required
              disabled={!loteSeleccionado}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">3. Sede Destino:</label>
            <select className="w-full border-gray-300 rounded-xl p-3.5 bg-white border" value={destino} onChange={(e) => setDestino(e.target.value)}>
              {PUNTOS_DISTRIBUCION.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button type="submit" disabled={!loteSeleccionado} className="w-full bg-brand-blue disabled:bg-gray-300 hover:bg-brand-blueDark text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center mt-4 shadow-md text-lg">
          <ArrowRightLeft size={20} className="mr-2" /> Ejecutar Traslado
        </button>
      </form>
    </div>
  );
}
