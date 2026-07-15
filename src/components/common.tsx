import type { ReactNode } from 'react';

interface NavItemProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

export function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-6 py-3.5 transition-all ${active ? 'bg-brand-blue/20 border-l-4 border-brand-pink text-brand-lilac' : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'}`}
    >
      <span className={`mr-3 ${active ? 'text-brand-pink' : ''}`}>{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}

export function NavItemMobile({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${active ? 'text-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
    >
      <div className={`${active ? 'bg-brand-blue/10' : ''} p-1.5 rounded-full transition-colors`}>{icon}</div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color: string;
  textColor?: string;
  subtitle?: string;
}

export function KpiCard({ title, value, icon, color, textColor = 'text-white', subtitle = '' }: KpiCardProps) {
  return (
    <div className={`${color} ${textColor} rounded-xl p-5 shadow-md relative overflow-hidden flex flex-col justify-center`}>
      <div className="absolute right-[-15px] top-[-10px] opacity-20 transform scale-150 flex items-center justify-center h-full">{icon}</div>
      <div className="relative z-10">
        <h4 className="text-xs md:text-sm font-medium opacity-90 mb-1">{title}</h4>
        <p className="text-2xl md:text-3xl font-bold">{value}</p>
        {subtitle && <p className="text-[10px] md:text-xs mt-2 font-medium opacity-80 bg-white/20 inline-block px-2 py-0.5 rounded">{subtitle}</p>}
      </div>
    </div>
  );
}
