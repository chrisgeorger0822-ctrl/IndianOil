"use client"

import { useState } from 'react';
import { Search, MapPin, Phone, Star, ChevronRight, Fuel } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const DISTRIBUTORS = [
  { id: 1, name: 'Bharat Indane Gas Service', brand: 'Indane', address: 'Plot 45, MIDC Industrial Area, Mumbai', rating: 4.8, distance: '1.2 km', stock: 'Available', price: '₹950.50' },
  { id: 2, name: 'Jyoti HP Gas Agency', brand: 'HP Gas', address: 'Shop 4, Green View Heights, Powai', rating: 4.5, distance: '2.8 km', stock: 'Low', price: '₹948.00' },
  { id: 3, name: 'Speedy Bharat Gas', brand: 'Bharat Gas', address: 'Station Road, Vile Parle East', rating: 4.2, distance: '3.5 km', stock: 'Available', price: '₹952.00' },
  { id: 4, name: 'New Metro Indane', brand: 'Indane', address: 'Linking Road, Bandra West', rating: 4.9, distance: '4.1 km', stock: 'Out of Stock', price: '₹950.50' },
  { id: 5, name: 'Global Energy HP', brand: 'HP Gas', address: 'Andheri Kurla Road, Marol', rating: 4.4, distance: '5.2 km', stock: 'Available', price: '₹949.00' },
];

export default function LocatorPage() {
  const [selected, setSelected] = useState(DISTRIBUTORS[0]);

  return (
    <div className="h-[calc(100svh-64px)] flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-[400px] border-r border-white/10 flex flex-col bg-card">
        <div className="p-6 space-y-4 shadow-lg z-10">
          <h1 className="text-2xl font-bold">Find Distributor</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel" />
            <Input 
              placeholder="Pincode, city or agency name..." 
              className="pl-10 bg-background border-white/5"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['All', 'Indane', 'HP Gas', 'Bharat Gas'].map(brand => (
              <Badge key={brand} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
                {brand}
              </Badge>
            ))}
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {DISTRIBUTORS.map((d) => (
              <div 
                key={d.id}
                onClick={() => setSelected(d)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  selected.id === d.id ? 'bg-primary/10 border-primary' : 'bg-background border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${
                      d.brand === 'Indane' ? 'bg-primary/20 text-primary' :
                      d.brand === 'HP Gas' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      <Fuel className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">{d.brand}</span>
                  </div>
                  <Badge variant={d.stock === 'Available' ? 'default' : d.stock === 'Low' ? 'secondary' : 'destructive'} className="text-[10px]">
                    {d.stock}
                  </Badge>
                </div>
                <h3 className="font-bold text-white group-hover:text-primary transition-colors">{d.name}</h3>
                <p className="text-xs text-steel mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {d.address}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                      <Star className="w-3 h-3 fill-current" /> {d.rating}
                    </span>
                    <span className="text-xs text-steel font-medium">{d.distance}</span>
                  </div>
                  <span className="font-code text-sm font-bold text-white">{d.price}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Map Content */}
      <main className="flex-1 bg-background relative overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-[#161b2e] flex items-center justify-center">
          <div className="text-center space-y-4 p-8 max-w-md">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-primary animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold">Map View Unavailable</h2>
            <p className="text-steel">
              To view the interactive map, please provide a valid Google Maps API Key. You can still use the sidebar to find and contact distributors.
            </p>
            <Button className="bg-primary hover:bg-secondary">
              Grant Location Access
            </Button>
          </div>
          
          {/* Mock Markers */}
          <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-primary rounded-full border-4 border-white shadow-xl cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
            <Fuel className="w-4 h-4 text-white" />
          </div>
          <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-xl cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
            <Fuel className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Selected Overlay */}
        <div className="absolute bottom-8 left-8 right-8 md:right-auto md:w-96 z-20">
          <div className="p-6 bg-card border border-white/10 rounded-2xl shadow-2xl space-y-4">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold">{selected.name}</h2>
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex-1 border-white/5 hover:bg-white/5">
                <Phone className="w-4 h-4 mr-2" /> Call
              </Button>
              <Button className="flex-1 bg-primary hover:bg-secondary">
                Directions
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
