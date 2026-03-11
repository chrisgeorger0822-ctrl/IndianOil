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

  if (!mounted) return <div className="h-14 bg-white border-b border-border" />;

  return (
    <div className="w-full bg-white border-b border-border overflow-hidden h-14 flex items-center relative z-20 group">
      <div className="bg-foreground px-8 h-full flex items-center z-10 shrink-0 font-extrabold text-white text-[11px] uppercase tracking-[0.3em] border-r border-border shadow-[10px_0_30px_rgba(0,0,0,0.05)]">
        Live Index <span className="text-primary ml-2">14.2kg</span>
      </div>
      <div className="flex animate-ticker whitespace-nowrap items-center">
        {[...MOCK_PRICES, ...MOCK_PRICES].map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 px-12 border-r border-border/50 group-hover:bg-muted/30 transition-colors h-full">
            <span className="font-extrabold text-foreground text-xs uppercase tracking-widest">{item.city}</span>
            <span className="font-code text-base text-foreground/80 font-bold">₹{item.price}</span>
            <span className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full ${
              item.trend === 'up' ? 'text-destructive bg-destructive/5' : 
              item.trend === 'down' ? 'text-success bg-success/5' : 'text-muted-foreground bg-muted'
            }`}>
              {item.change !== '0.00' ? (item.trend === 'up' ? '▲' : '▼') : '•'} {item.change}
            </span>
          </div>
        ))}
      </div>
      {/* Visual Fade effect at ends */}
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
    </div>
  );
}