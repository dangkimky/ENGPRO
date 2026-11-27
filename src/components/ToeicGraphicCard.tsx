import React from 'react';
import { ToeicGraphicData } from '../data/toeicTypes';
import { Calendar, Receipt, BarChart3, MapPin, Tag } from 'lucide-react';

interface ToeicGraphicCardProps {
  graphic: ToeicGraphicData;
}

/**
 * Renders realistic TOEIC Part 3/4 visual graphics (Schedules, Invoices, Bar Data, Directories, Coupons).
 */
export const ToeicGraphicCard: React.FC<ToeicGraphicCardProps> = ({ graphic }) => {
  const iconMap = {
    schedule: <Calendar size={16} className="text-indigo-600" />,
    invoice: <Receipt size={16} className="text-emerald-600" />,
    chart: <BarChart3 size={16} className="text-amber-600" />,
    directory: <MapPin size={16} className="text-rose-600" />,
    coupon: <Tag size={16} className="text-purple-600" />
  };

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-white overflow-hidden shadow-sm text-slate-800">
      <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {iconMap[graphic.kind]}
          <span className="font-black text-xs sm:text-sm text-slate-900 tracking-tight">
            {graphic.title}
          </span>
        </div>
        {graphic.subtitle && (
          <span className="text-[11px] font-bold text-slate-500">{graphic.subtitle}</span>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {graphic.headers.map((h, i) => (
                <th key={i} className="px-3.5 py-2 font-black text-slate-700 uppercase text-[11px]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {graphic.rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className={`px-3.5 py-2.5 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {graphic.footerNote && (
        <div className="px-4 py-2 bg-amber-50/60 border-t border-amber-100 text-[11px] font-medium text-amber-900 italic">
          {graphic.footerNote}
        </div>
      )}
    </div>
  );
};
