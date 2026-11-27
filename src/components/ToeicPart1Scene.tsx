import React from 'react';

export type Part1SceneId =
  | 'office_meeting'
  | 'warehouse_forklift'
  | 'cafe_patio'
  | 'construction_site'
  | 'train_station'
  | 'presentation_hall'
  | 'store_display'
  | 'park_walkway'
  | 'lab_technician'
  | 'library_desk'
  | 'street_crossing'
  | 'kitchen_chef';

interface ToeicPart1SceneProps {
  sceneId: Part1SceneId;
  className?: string;
}

/**
 * Crisp, zero-latency inline SVG vector scenes for TOEIC Part 1 Photographs.
 * Eliminates external stock image breakages and loads instantaneously offline on mobile/APK.
 */
export const ToeicPart1Scene: React.FC<ToeicPart1SceneProps> = ({ sceneId, className = '' }) => {
  const renderScene = () => {
    switch (sceneId) {
      case 'office_meeting':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#f1f5f9" />
            <rect x="0" y="185" width="400" height="55" fill="#cbd5e1" />
            {/* Window / Whiteboard */}
            <rect x="110" y="20" width="180" height="80" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
            <polyline points="130,80 165,55 205,68 255,35" fill="none" stroke="#4f46e5" strokeWidth="3" />
            <circle cx="255" cy="35" r="4" fill="#4f46e5" />
            {/* Conference Table */}
            <polygon points="75,145 325,145 355,195 45,195" fill="#92400e" />
            {/* Laptops & Papers on table */}
            <polygon points="120,152 155,152 162,166 114,166" fill="#334155" />
            <rect x="122" y="133" width="32" height="19" rx="2" fill="#1e293b" />
            <rect x="195" y="156" width="28" height="18" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="245" y="154" width="32" height="20" fill="#ffffff" stroke="#cbd5e1" />
            {/* Woman standing pointing */}
            <circle cx="95" cy="78" r="14" fill="#fed7aa" />
            <path d="M78,125 C78,98 112,98 112,125 L114,148 L76,148 Z" fill="#4f46e5" />
            <line x1="110" y1="106" x2="132" y2="75" stroke="#fed7aa" strokeWidth="5" strokeLinecap="round" />
            {/* Man seated */}
            <circle cx="215" cy="96" r="13" fill="#fdba74" />
            <path d="M198,145 C198,116 232,116 232,145 Z" fill="#0f172a" />
            {/* Woman seated right */}
            <circle cx="285" cy="98" r="13" fill="#fed7aa" />
            <path d="M268,145 C268,116 302,116 302,145 Z" fill="#0d9488" />
          </svg>
        );

      case 'warehouse_forklift':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#e2e8f0" />
            <rect x="0" y="185" width="400" height="55" fill="#94a3b8" />
            {/* Storage Shelves */}
            <rect x="240" y="30" width="140" height="155" fill="none" stroke="#475569" strokeWidth="5" />
            <line x1="240" y1="82" x2="380" y2="82" stroke="#475569" strokeWidth="4" />
            <line x1="240" y1="134" x2="380" y2="134" stroke="#475569" strokeWidth="4" />
            {/* Cardboard Boxes */}
            <rect x="252" y="42" width="45" height="38" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <rect x="305" y="48" width="55" height="32" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <rect x="255" y="96" width="52" height="36" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <rect x="315" y="94" width="48" height="38" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            {/* Forklift */}
            <rect x="90" y="130" width="65" height="45" rx="6" fill="#eab308" />
            <rect x="100" y="95" width="42" height="35" fill="none" stroke="#1e293b" strokeWidth="4" />
            <line x1="162" y1="65" x2="162" y2="180" stroke="#1e293b" strokeWidth="6" />
            <line x1="162" y1="160" x2="215" y2="160" stroke="#334155" strokeWidth="5" />
            <rect x="172" y="122" width="40" height="36" fill="#d97706" stroke="#78350f" strokeWidth="2" />
            <circle cx="105" cy="180" r="14" fill="#1e293b" />
            <circle cx="145" cy="180" r="12" fill="#1e293b" />
            {/* Worker wearing safety vest & hard hat */}
            <circle cx="52" cy="105" r="12" fill="#fed7aa" />
            <path d="M39,99 C39,88 65,88 65,99 Z" fill="#facc15" />
            <rect x="38" y="120" width="28" height="40" rx="5" fill="#f97316" />
            <rect x="40" y="160" width="10" height="28" fill="#1e3a8a" />
            <rect x="54" y="160" width="10" height="28" fill="#1e3a8a" />
          </svg>
        );

      case 'cafe_patio':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#bae6fd" />
            <rect x="0" y="165" width="400" height="75" fill="#d6d3d1" />
            {/* Cafe Building Awning */}
            <rect x="15" y="35" width="120" height="130" fill="#78350f" />
            <polygon points="10,75 145,75 155,98 5,98" fill="#dc2626" />
            <rect x="35" y="108" width="55" height="45" fill="#fef3c7" />
            {/* Patio Umbrellas */}
            <line x1="230" y1="68" x2="230" y2="180" stroke="#475569" strokeWidth="4" />
            <path d="M175,78 Q230,38 285,78 Z" fill="#0d9488" />
            <line x1="335" y1="78" x2="335" y2="180" stroke="#475569" strokeWidth="4" />
            <path d="M285,88 Q335,48 385,88 Z" fill="#f59e0b" />
            {/* Round Tables & Chairs */}
            <ellipse cx="230" cy="152" rx="34" ry="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <rect x="190" y="152" width="18" height="28" fill="#475569" />
            <rect x="252" y="152" width="18" height="28" fill="#475569" />
            {/* Cup on table */}
            <rect x="225" y="140" width="10" height="10" fill="#ffffff" stroke="#64748b" />
            {/* Empty Chairs stacked or aligned */}
            <ellipse cx="335" cy="158" rx="30" ry="7" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <rect x="300" y="156" width="16" height="26" fill="#475569" />
            <rect x="354" y="156" width="16" height="26" fill="#475569" />
          </svg>
        );

      case 'construction_site':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#dbeafe" />
            <rect x="0" y="185" width="400" height="55" fill="#a8a29e" />
            {/* Building Frame / Ladder */}
            <rect x="220" y="30" width="140" height="155" fill="#e5e7eb" stroke="#6b7280" strokeWidth="3" />
            <line x1="250" y1="55" x2="225" y2="185" stroke="#475569" strokeWidth="4" />
            <line x1="270" y1="55" x2="245" y2="185" stroke="#475569" strokeWidth="4" />
            <line x1="245" y1="85" x2="265" y2="85" stroke="#475569" strokeWidth="3" />
            <line x1="239" y1="115" x2="259" y2="115" stroke="#475569" strokeWidth="3" />
            <line x1="233" y1="145" x2="253" y2="145" stroke="#475569" strokeWidth="3" />
            {/* Two Workers examining blueprint */}
            <circle cx="95" cy="95" r="13" fill="#fed7aa" />
            <path d="M81,88 C81,76 109,76 109,88 Z" fill="#facc15" />
            <rect x="80" y="112" width="30" height="42" rx="4" fill="#ea580c" />
            <rect x="82" y="154" width="11" height="32" fill="#1e293b" />
            <rect x="97" y="154" width="11" height="32" fill="#1e293b" />

            <circle cx="165" cy="98" r="13" fill="#fdba74" />
            <path d="M151,91 C151,79 179,79 179,91 Z" fill="#ffffff" stroke="#94a3b8" />
            <rect x="150" y="114" width="30" height="40" rx="4" fill="#0284c7" />
            <rect x="152" y="154" width="11" height="32" fill="#1e293b" />
            <rect x="167" y="154" width="11" height="32" fill="#1e293b" />
            {/* Blueprint Paper held between them */}
            <polygon points="108,125 154,120 158,142 104,146" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
          </svg>
        );

      case 'train_station':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#e0e7ff" />
            <rect x="0" y="170" width="400" height="70" fill="#cbd5e1" />
            <line x1="0" y1="175" x2="400" y2="175" stroke="#facc15" strokeWidth="4" />
            {/* Train Car */}
            <rect x="20" y="65" width="230" height="105" rx="14" fill="#334155" />
            <rect x="40" y="85" width="48" height="36" rx="4" fill="#bae6fd" />
            <rect x="102" y="85" width="48" height="36" rx="4" fill="#bae6fd" />
            <rect x="164" y="85" width="48" height="36" rx="4" fill="#bae6fd" />
            <rect x="220" y="85" width="22" height="80" fill="#94a3b8" />
            {/* Overhead Sign */}
            <rect x="275" y="25" width="105" height="34" rx="4" fill="#1e293b" />
            <text x="327" y="47" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">PLATFORM 4</text>
            {/* Passenger with suitcase */}
            <circle cx="305" cy="112" r="12" fill="#fed7aa" />
            <rect x="291" y="128" width="28" height="38" rx="4" fill="#4f46e5" />
            <rect x="293" y="166" width="10" height="26" fill="#0f172a" />
            <rect x="307" y="166" width="10" height="26" fill="#0f172a" />
            <rect x="328" y="150" width="26" height="38" rx="3" fill="#dc2626" />
            <line x1="341" y1="132" x2="341" y2="150" stroke="#1e293b" strokeWidth="3" />
          </svg>
        );

      case 'presentation_hall':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#f8fafc" />
            <rect x="0" y="185" width="400" height="55" fill="#e2e8f0" />
            {/* Projection Screen */}
            <rect x="120" y="22" width="190" height="105" fill="#ffffff" stroke="#334155" strokeWidth="4" />
            <rect x="145" y="75" width="24" height="38" fill="#6366f1" />
            <rect x="185" y="55" width="24" height="58" fill="#10b981" />
            <rect x="225" y="42" width="24" height="71" fill="#f59e0b" />
            {/* Podium & Presenter */}
            <circle cx="85" cy="82" r="13" fill="#fdba74" />
            <rect x="70" y="99" width="30" height="46" rx="4" fill="#1e293b" />
            <rect x="65" y="135" width="44" height="52" fill="#78350f" />
            {/* Seated Audience heads */}
            <circle cx="170" cy="160" r="11" fill="#475569" />
            <circle cx="215" cy="160" r="11" fill="#334155" />
            <circle cx="260" cy="160" r="11" fill="#64748b" />
            <circle cx="305" cy="160" r="11" fill="#475569" />
          </svg>
        );

      case 'store_display':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#fefce8" />
            <rect x="0" y="185" width="400" height="55" fill="#e5e7eb" />
            {/* Display Shelves */}
            <rect x="30" y="35" width="160" height="150" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
            <line x1="30" y1="85" x2="190" y2="85" stroke="#94a3b8" strokeWidth="3" />
            <line x1="30" y1="135" x2="190" y2="135" stroke="#94a3b8" strokeWidth="3" />
            {/* Merchandise Items */}
            <circle cx="58" cy="70" r="11" fill="#ef4444" />
            <circle cx="92" cy="70" r="11" fill="#f97316" />
            <circle cx="126" cy="70" r="11" fill="#22c55e" />
            <rect x="46" y="102" width="32" height="30" fill="#3b82f6" rx="4" />
            <rect x="90" y="102" width="32" height="30" fill="#8b5cf6" rx="4" />
            <rect x="134" y="102" width="32" height="30" fill="#ec4899" rx="4" />
            {/* Shopper pushing cart */}
            <circle cx="295" cy="95" r="13" fill="#fed7aa" />
            <rect x="281" y="112" width="28" height="45" rx="4" fill="#10b981" />
            <rect x="283" y="157" width="10" height="30" fill="#1e293b" />
            <rect x="297" y="157" width="10" height="30" fill="#1e293b" />
            <polygon points="215,128 265,128 258,162 222,162" fill="none" stroke="#64748b" strokeWidth="3" />
            <line x1="265" y1="128" x2="282" y2="122" stroke="#64748b" strokeWidth="3" />
            <circle cx="226" cy="175" r="6" fill="#1e293b" />
            <circle cx="254" cy="175" r="6" fill="#1e293b" />
          </svg>
        );

      case 'park_walkway':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="160" fill="#bae6fd" />
            <rect x="0" y="155" width="400" height="85" fill="#86efac" />
            <polygon points="120,155 280,155 340,240 60,240" fill="#e7e5e4" />
            {/* Trees */}
            <rect x="52" y="95" width="16" height="65" fill="#78350f" />
            <circle cx="60" cy="78" r="35" fill="#16a34a" />
            <rect x="330" y="88" width="16" height="72" fill="#78350f" />
            <circle cx="338" cy="72" r="38" fill="#15803d" />
            {/* Park Bench */}
            <rect x="245" y="145" width="68" height="12" fill="#92400e" />
            <rect x="245" y="162" width="68" height="8" fill="#92400e" />
            <line x1="252" y1="145" x2="252" y2="180" stroke="#1e293b" strokeWidth="3" />
            <line x1="306" y1="145" x2="306" y2="180" stroke="#1e293b" strokeWidth="3" />
            {/* Pedestrian walking */}
            <circle cx="170" cy="115" r="11" fill="#fed7aa" />
            <rect x="158" y="129" width="24" height="36" rx="4" fill="#ec4899" />
            <line x1="164" y1="165" x2="156" y2="195" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
            <line x1="176" y1="165" x2="186" y2="195" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
          </svg>
        );

      case 'lab_technician':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#ecfeff" />
            <rect x="0" y="165" width="400" height="75" fill="#334155" />
            {/* Lab Cabinets */}
            <rect x="245" y="25" width="125" height="90" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
            {/* Microscope & Beakers */}
            <rect x="195" y="148" width="45" height="16" fill="#475569" />
            <path d="M210,148 L210,105 L228,118" fill="none" stroke="#1e293b" strokeWidth="6" />
            <rect x="265" y="128" width="18" height="36" rx="3" fill="#38bdf8" opacity="0.7" />
            <rect x="295" y="135" width="18" height="29" rx="3" fill="#34d399" opacity="0.7" />
            {/* Scientist in white lab coat */}
            <circle cx="145" cy="78" r="14" fill="#fed7aa" />
            <rect x="122" y="96" width="46" height="70" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="165" y1="115" x2="202" y2="128" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
          </svg>
        );

      case 'library_desk':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#fef3c7" />
            {/* Bookshelves Background */}
            <rect x="220" y="20" width="155" height="170" fill="#78350f" />
            <rect x="232" y="34" width="14" height="36" fill="#ef4444" />
            <rect x="250" y="34" width="14" height="36" fill="#3b82f6" />
            <rect x="268" y="34" width="14" height="36" fill="#10b981" />
            <rect x="295" y="34" width="14" height="36" fill="#f59e0b" />
            <line x1="220" y1="74" x2="375" y2="74" stroke="#451a03" strokeWidth="5" />
            <line x1="220" y1="128" x2="375" y2="128" stroke="#451a03" strokeWidth="5" />
            {/* Reading Desk & Lamp */}
            <rect x="30" y="150" width="175" height="20" fill="#92400e" />
            <line x1="165" y1="150" x2="175" y2="112" stroke="#1e293b" strokeWidth="4" />
            <polygon points="155,112 190,112 182,95 162,95" fill="#16a34a" />
            {/* Open Book */}
            <polygon points="75,148 115,142 150,148 112,152" fill="#ffffff" stroke="#94a3b8" />
            {/* Woman reading */}
            <circle cx="105" cy="96" r="13" fill="#fed7aa" />
            <path d="M88,150 C88,118 122,118 122,150 Z" fill="#6366f1" />
          </svg>
        );

      case 'street_crossing':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="150" fill="#bae6fd" />
            <rect x="0" y="145" width="400" height="95" fill="#475569" />
            {/* Crosswalk Stripes */}
            <rect x="135" y="160" width="38" height="10" fill="#ffffff" />
            <rect x="135" y="182" width="38" height="10" fill="#ffffff" />
            <rect x="135" y="204" width="38" height="10" fill="#ffffff" />
            {/* Parked Car */}
            <rect x="245" y="112" width="115" height="40" rx="8" fill="#0284c7" />
            <rect x="268" y="92" width="66" height="24" rx="5" fill="#38bdf8" />
            <circle cx="270" cy="154" r="11" fill="#0f172a" />
            <circle cx="335" cy="154" r="11" fill="#0f172a" />
            {/* Pedestrians */}
            <circle cx="105" cy="92" r="11" fill="#fed7aa" />
            <rect x="93" y="106" width="24" height="36" fill="#f59e0b" />
            <rect x="95" y="142" width="8" height="24" fill="#1e293b" />
            <rect x="107" y="142" width="8" height="24" fill="#1e293b" />
          </svg>
        );

      case 'kitchen_chef':
        return (
          <svg viewBox="0 0 400 240" className="w-full h-full">
            <rect width="400" height="240" fill="#f1f5f9" />
            {/* Hanging Pots */}
            <line x1="80" y1="35" x2="320" y2="35" stroke="#475569" strokeWidth="4" />
            <circle cx="130" cy="62" r="15" fill="#94a3b8" />
            <line x1="130" y1="35" x2="130" y2="48" stroke="#334155" strokeWidth="2" />
            <circle cx="280" cy="65" r="17" fill="#64748b" />
            <line x1="280" y1="35" x2="280" y2="48" stroke="#334155" strokeWidth="2" />
            {/* Stainless Counter */}
            <rect x="35" y="155" width="330" height="85" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
            {/* Chef */}
            <rect x="182" y="54" width="36" height="26" rx="4" fill="#ffffff" stroke="#cbd5e1" />
            <circle cx="200" cy="92" r="14" fill="#fed7aa" />
            <rect x="176" y="109" width="48" height="46" rx="6" fill="#ffffff" stroke="#94a3b8" />
            {/* Plates on counter */}
            <ellipse cx="125" cy="153" rx="22" ry="6" fill="#ffffff" stroke="#475569" />
            <ellipse cx="275" cy="153" rx="22" ry="6" fill="#ffffff" stroke="#475569" />
          </svg>
        );
    }
  };

  return (
    <div className={`rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 select-none ${className}`}>
      {renderScene()}
    </div>
  );
};
