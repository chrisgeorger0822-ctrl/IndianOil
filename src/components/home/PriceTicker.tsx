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

  if (!mounted) return <div className="h-10 bg-card border-b border-white/5" />;

  return (
    <div className="w-full bg-card border-b border-white/5 overflow-hidden h-10 flex items-center relative z-20">
      <div className="bg-primary px-4 h-full flex items-center z-10 shrink-0 font-bold text-white text-xs uppercase tracking-widest border-r border-white/10">
        Live Prices (14.2 kg)
      </div>
      <div className="flex animate-ticker whitespace-nowrap items-center hover:pause">
        {[...MOCK_PRICES, ...MOCK_PRICES].map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 px-8 border-r border-white/5 last:border-0">
            <span className="font-bold text-white text-sm">{item.city}</span>
            <span className="font-code text-sm text-steel">₹{item.price}</span>
            <span className={`text-xs font-bold ${
              item.trend === 'up' ? 'text-destructive' : 
              item.trend === 'down' ? 'text-success' : 'text-steel'
            }`}>
              {item.change !== '0.00' ? (item.trend === 'up' ? '▲' : '▼') : ''} {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
