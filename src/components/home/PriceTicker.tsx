"use client"

import { useEffect, useState } from 'react';

const MOCK_PRICES = [
  { city: 'Mumbai', price: '950.50', change: '-12.00', trend: 'down' },
  { city: 'Delhi', price: '903.00', change: '+5.00', trend: 'up' },
  { city: 'Bangalore', price: '975.00', change: '0.00', trend: 'stable' },
  { city: 'Chennai', price: '960.00', change: '-2.50', trend: 'down' },
  { city: 'Kolkata', price: '925.00', change: '+8.00', trend: 'up' },
  { city: 'Hyderabad', price: '982.00', change: '-4.00', trend: 'down' },
  { city: 'Pune', price: '948.50', change: '+1.50', trend: 'up' },
  { city: 'Ahmedabad', price: '955.00', change: '0.00', trend: 'stable' },
];

export function PriceTicker() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-12 bg-card border-b border-white/5" />;

  return (
    <div className="w-full bg-card border-b border-white/5 overflow-hidden h-12 flex items-center relative z-20 group">
      <div className="bg-primary px-6 h-full flex items-center z-10 shrink-0 font-bold text-white text-[10px] uppercase tracking-[0.2em] border-r border-white/10 shadow-[4px_0_15px_rgba(0,0,0,0.5)]">
        Live Index (14.2kg)
      </div>
      <div className="flex animate-ticker whitespace-nowrap items-center">
        {[...MOCK_PRICES, ...MOCK_PRICES].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 px-10 border-r border-white/5 last:border-0 group-hover:bg-white/[0.02] transition-colors h-full">
            <span className="font-bold text-white text-xs uppercase tracking-widest">{item.city}</span>
            <span className="font-code text-sm text-white/80 font-bold">₹{item.price}</span>
            <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
              item.trend === 'up' ? 'text-destructive bg-destructive/10' : 
              item.trend === 'down' ? 'text-success bg-success/10' : 'text-muted-foreground bg-white/5'
            }`}>
              {item.change !== '0.00' ? (item.trend === 'up' ? '▲' : '▼') : '•'} {item.change}
            </span>
          </div>
        ))}
      </div>
      {/* Visual Fade effect at ends */}
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-card to-transparent pointer-events-none z-10" />
    </div>
  );
}