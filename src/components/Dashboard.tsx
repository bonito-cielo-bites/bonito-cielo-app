import { BarChart3, Package, AlertCircle, Banknote, CreditCard, Smartphone } from 'lucide-react';
import { KpiCard } from './common';
import { MEDIOS_PAGO } from '../config/catalogo';
import type { ItemInventario, Venta } from '../types';

interface DashboardProps {
  inventario: ItemInventario[];
  ventas: Venta[];
}

export function Dashboard({ inventario, ventas }: DashboardProps) {
  const ventasHoy = ventas.reduce((acc, v) => acc + v.total, 0);
  const totalItems = inventario.reduce((acc, i) => acc + i.cantidad, 0);
  const ahora = new Date();
  const alertas = inventario.filter((i) => {
    const dias = (new Date(i.vencimiento).getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24);
    return dias <= 15 && i.cantidad > 0;
  });

  const ventasPorMedio = ventas.reduce<Record<string, number>>((acc, v) => {
    acc[v.medioPago] = (acc[v.medioPago] || 0) + v.total;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <KpiCard title="Ventas de Hoy" value={`$${ventasHoy.toLocaleString()}`} icon={<BarChart3 size={80} />} color="bg-brand-blue" />
        <KpiCard title="Total Unidades en Stock" value={totalItems} icon={<Package size={80} />} color="bg-brand-lilac" textColor="text-gray-800" />
        <KpiCard title="Alertas de Vencimiento" value={alertas.length} icon={<AlertCircle size={80} />} color="bg-brand-orange" subtitle="Lotes próximos a vencer" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <Banknote size={20} className="mr-2 text-brand-blue" /> Resumen Caja (Hoy)
          </h3>
          <div className="space-y-3">
            {MEDIOS_PAGO.map((medio) => (
              <div key={medio} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="flex items-center text-gray-600 text-sm md:text-base">
                  {medio === 'Efectivo' && <Banknote size={18} className="mr-2 text-green-600" />}
                  {medio === 'Datáfono' && <CreditCard size={18} className="mr-2 text-blue-600" />}
                  {medio === 'Transferencia' && <Smartphone size={18} className="mr-2 text-purple-600" />}
                  {medio}
                </span>
                <span className="font-bold text-gray-800">${(ventasPorMedio[medio] || 0).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 border border-gray-100 overflow-hidden">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center text-brand-orange">
            <AlertCircle size={20} className="mr-2" /> Prioridad (PEPS)
          </h3>
          <div className="max-h-64 overflow-y-auto pr-2">
            {alertas.length > 0 ? (
              <ul className="space-y-3">
                {alertas.map((a) => (
                  <li key={a.id} className="flex justify-between items-center p-3 bg-orange-50 border border-orange-100 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">
                        {a.producto} - {a.presentacion}
                      </p>
                      <p className="text-xs text-gray-500">
                        {a.ubicacion} | Lote: {a.lote}
                      </p>
                    </div>
                    <div className="text-right whitespace-nowrap ml-2">
                      <p className="text-sm font-bold text-brand-orange">Vence: {a.vencimiento}</p>
                      <p className="text-xs text-gray-600">{a.cantidad} unds disp.</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic text-center py-8 text-sm">No hay lotes próximos a vencer.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
