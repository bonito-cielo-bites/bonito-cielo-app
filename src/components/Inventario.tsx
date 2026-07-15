import { useState, type FormEvent } from 'react';
import { BarChart3, Package, Info, Plus, Save, X, Edit2 } from 'lucide-react';
import { CATALOGO, PUNTOS_DISTRIBUCION } from '../config/catalogo';
import type { ItemInventario } from '../types';

interface InventarioProps {
  inventario: ItemInventario[];
  setInventario: (inventario: ItemInventario[]) => void;
  notificar: (mensaje: string) => void;
}

interface NuevoLote {
  ubicacion: string;
  productoCat: 'pandebonos' | 'confitura';
  presentacionId: string;
  lote: string;
  vencimiento: string;
  cantidad: number;
}

export function Inventario({ inventario, setInventario, notificar }: InventarioProps) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<ItemInventario | null>(null);
  const [nuevo, setNuevo] = useState<NuevoLote>({
    ubicacion: PUNTOS_DISTRIBUCION[0],
    productoCat: 'pandebonos',
    presentacionId: CATALOGO.pandebonos.presentaciones[0].id,
    lote: '',
    vencimiento: '',
    cantidad: 10,
  });

  const resumenStock = PUNTOS_DISTRIBUCION.map((punto) => {
    const stockPunto = inventario.filter((i) => i.ubicacion === punto);
    return {
      punto,
      pandebonos_fam: stockPunto.filter((i) => i.presentacionId === 'p_fam').reduce((a, b) => a + b.cantidad, 0),
      pandebonos_com: stockPunto.filter((i) => i.presentacionId === 'p_com').reduce((a, b) => a + b.cantidad, 0),
      pandebonos_ant: stockPunto.filter((i) => i.presentacionId === 'p_ant').reduce((a, b) => a + b.cantidad, 0),
      confitura_105: stockPunto.filter((i) => i.presentacionId === 'c_105').reduce((a, b) => a + b.cantidad, 0),
      confitura_140: stockPunto.filter((i) => i.presentacionId === 'c_140').reduce((a, b) => a + b.cantidad, 0),
      total: stockPunto.reduce((a, b) => a + b.cantidad, 0),
    };
  });

  const registrarProduccion = (e: FormEvent) => {
    e.preventDefault();
    const prod = CATALOGO[nuevo.productoCat];
    const pres = prod.presentaciones.find((p) => p.id === nuevo.presentacionId)!;
    setInventario([
      ...inventario,
      {
        id: Date.now(),
        producto: prod.nombre,
        presentacion: pres.nombre,
        presentacionId: nuevo.presentacionId,
        ubicacion: nuevo.ubicacion,
        lote: nuevo.lote,
        vencimiento: nuevo.vencimiento,
        cantidad: nuevo.cantidad,
      },
    ]);
    notificar('Lote ingresado al inventario exitosamente.');
    setShowForm(false);
    setNuevo({ ...nuevo, lote: '', vencimiento: '', cantidad: 10 });
  };

  const startEdit = (item: ItemInventario) => {
    setEditId(item.id);
    setEditData({ ...item });
  };

  const saveEdit = () => {
    if (!editData) return;
    setInventario(inventario.map((i) => (i.id === editId ? editData : i)));
    setEditId(null);
    notificar('Lote modificado correctamente.');
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center mb-4">
          <BarChart3 size={24} className="text-brand-orange mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Resumen General por Sede</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {resumenStock.map((s, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 relative overflow-hidden transition-transform hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <Package size={80} />
              </div>
              <h4 className="font-bold text-brand-blue text-lg mb-3 border-b border-gray-100 pb-2 flex justify-between">
                {s.punto} <span className="text-xs bg-brand-blue/10 text-brand-blue px-2 py-1 rounded-full font-bold">Total: {s.total}</span>
              </h4>
              <div className="space-y-2 text-sm text-gray-600 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Familiar (50u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_fam}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Pa' compartir (25u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_com}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-gray-800 font-medium">Pand. Pal' antojo (13u):</span>
                  <span className="font-bold bg-gray-100 px-2 py-0.5 rounded text-gray-800">{s.pandebonos_ant}</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-2 border-t border-dashed border-gray-200">
                  <span className="truncate pr-2 text-brand-orange font-medium">Confitura Peq. (105ml):</span>
                  <span className="font-bold bg-orange-50 text-brand-orange px-2 py-0.5 rounded">{s.confitura_105}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="truncate pr-2 text-brand-orange font-medium">Confitura Gde. (140ml):</span>
                  <span className="font-bold bg-orange-50 text-brand-orange px-2 py-0.5 rounded">{s.confitura_140}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
              <Package size={22} className="mr-2 text-brand-blue" /> Inventario Detallado por Lotes
            </h3>
            <p className="text-sm text-gray-500 mt-1.5 flex items-start sm:items-center">
              <Info size={16} className="mr-1.5 shrink-0 mt-0.5 sm:mt-0 text-brand-lilac" /> Aquí ves el historial exacto. Usa el lápiz para corregir errores de digitación.
            </p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blueDark text-white px-5 py-2.5 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            <Plus size={18} className="mr-2" /> Ingresar Nuevo Lote
          </button>
        </div>
        {showForm && (
          <form onSubmit={registrarProduccion} className="bg-brand-lilac/10 p-5 md:p-6 border-b border-brand-lilac/30 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 animate-fade-in-down">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Producto a ingresar</label>
              <select
                className="w-full border-gray-300 rounded-lg p-2.5"
                value={nuevo.productoCat}
                onChange={(e) => {
                  const cat = e.target.value as 'pandebonos' | 'confitura';
                  setNuevo({ ...nuevo, productoCat: cat, presentacionId: CATALOGO[cat].presentaciones[0].id });
                }}
              >
                <option value="pandebonos">Minipandebonitos</option>
                <option value="confitura">Confitura de Frutos Rojos</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Presentación</label>
              <select className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.presentacionId} onChange={(e) => setNuevo({ ...nuevo, presentacionId: e.target.value })}>
                {CATALOGO[nuevo.productoCat].presentaciones.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sede de Ubicación</label>
              <select className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.ubicacion} onChange={(e) => setNuevo({ ...nuevo, ubicacion: e.target.value })}>
                {PUNTOS_DISTRIBUCION.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Código de Lote</label>
              <input type="text" required placeholder="Ej: L-010" className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.lote} onChange={(e) => setNuevo({ ...nuevo, lote: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fecha de Vencimiento</label>
              <input type="date" required className="w-full border-gray-300 rounded-lg p-2.5 text-gray-700" value={nuevo.vencimiento} onChange={(e) => setNuevo({ ...nuevo, vencimiento: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Unidades Producidas</label>
              <input type="number" min={1} required className="w-full border-gray-300 rounded-lg p-2.5" value={nuevo.cantidad} onChange={(e) => setNuevo({ ...nuevo, cantidad: Number(e.target.value) })} />
            </div>
            <div className="md:col-span-3 flex justify-end mt-2">
              <button type="submit" className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orangeDark text-white font-bold py-3 px-8 rounded-lg shadow-md">
                Guardar Inventario
              </button>
            </div>
          </form>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 min-w-[800px]">
            <thead className="bg-gray-100/50 border-b border-gray-200">
              <tr>
                <th className="p-4 font-bold text-gray-800 w-1/4">Tipo de Producto</th>
                <th className="p-4 font-bold text-gray-800">Sede Actual</th>
                <th className="p-4 font-bold text-gray-800 w-24">Cód. Lote</th>
                <th className="p-4 font-bold text-gray-800 w-32">F. Vencimiento</th>
                <th className="p-4 font-bold text-gray-800 text-center w-24">
                  Unidades
                  <br />
                  <span className="text-[10px] text-gray-500 font-normal">Disponibles</span>
                </th>
                <th className="p-4 font-bold text-gray-800 text-center w-24">Corrección</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inventario
                .filter((i) => i.cantidad > 0)
                .map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-4">
                      <span className="font-bold text-brand-blue block">{item.producto}</span>
                      <span className="text-xs text-gray-500 font-medium">{item.presentacion}</span>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-md text-xs font-semibold text-gray-700 whitespace-nowrap shadow-sm">{item.ubicacion}</span>
                    </td>
                    {editId === item.id && editData ? (
                      <>
                        <td className="p-2">
                          <input type="text" className="w-full border-2 border-brand-blue p-1.5 rounded focus:outline-none" value={editData.lote} onChange={(e) => setEditData({ ...editData, lote: e.target.value })} />
                        </td>
                        <td className="p-2">
                          <input type="date" className="w-full border-2 border-brand-blue p-1.5 rounded text-xs focus:outline-none" value={editData.vencimiento} onChange={(e) => setEditData({ ...editData, vencimiento: e.target.value })} />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            className="w-full border-2 border-brand-blue p-1.5 rounded text-center font-bold focus:outline-none"
                            value={editData.cantidad}
                            onChange={(e) => setEditData({ ...editData, cantidad: Number(e.target.value) })}
                          />
                        </td>
                        <td className="p-4 flex justify-center gap-3">
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 bg-green-50 p-1.5 rounded-md" title="Guardar cambios">
                            <Save size={20} />
                          </button>
                          <button onClick={() => setEditId(null)} className="text-red-400 hover:text-red-600 bg-red-50 p-1.5 rounded-md" title="Cancelar">
                            <X size={20} />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="p-4 font-mono text-xs font-semibold text-gray-600">{item.lote}</td>
                        <td className="p-4 text-xs font-medium text-gray-600">{item.vencimiento}</td>
                        <td className="p-4 font-black text-gray-800 text-center text-lg">{item.cantidad}</td>
                        <td className="p-4 text-center">
                          <button onClick={() => startEdit(item)} className="text-gray-400 hover:text-brand-orange transition-colors p-2 hover:bg-orange-50 rounded-md" title="Corregir datos de este lote">
                            <Edit2 size={18} />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
