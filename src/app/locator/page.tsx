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
  const [searchQuery, setSearchQuery] = useState('');

  // Encode search query for Google Maps embed
  const mapSearch = searchQuery ? encodeURIComponent(searchQuery + ' Indane Gas Agency') : encodeURIComponent('Indane Gas Agency India');
  const mapSrc = `https://www.google.com/maps/embed/v1/search?key=YOUR_API_KEY_HERE&q=${mapSearch}`;
  // Note: For prototype purposes, using a generic embed URL without API key often works for simple views, or we can use a standard place search.
  const simpleMapSrc = `https://www.google.com/maps?q=${mapSearch}&output=embed`;

  return (
    <div className="h-[calc(100svh-96px)] flex flex-col md:flex-row overflow-hidden bg-white">
      {/* Sidebar */}
      <aside className="w-full md:w-[450px] border-r border-border flex flex-col bg-white shadow-xl z-10">
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight">Find An Agency</h1>
            <p className="text-sm text-muted-foreground">Find the nearest Indane gas agency in your area.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Enter Pincode or City..." 
              className="pl-12 h-14 bg-muted/30 border-none rounded-2xl focus:ring-primary/20 text-lg font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['All Brands', 'Indane', 'HP Gas', 'Bharat Gas'].map(brand => (
              <Badge 
                key={brand} 
                variant="outline" 
                className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-bold transition-all hover:bg-primary/10 ${brand === 'Indane' ? 'bg-primary/5 border-primary text-primary' : 'border-border'}`}
              >
                {brand}
              </Badge>
            ))}
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6 space-y-4">
            {DISTRIBUTORS.map((d) => (
              <div 
                key={d.id}
                onClick={() => setSelected(d)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer group ${
                  selected.id === d.id ? 'bg-primary/5 border-primary shadow-lg ring-1 ring-primary/20' : 'bg-white border-border hover:border-primary/20'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary">
                      <Fuel className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">{d.brand}</span>
                  </div>
                  <Badge variant={d.stock === 'Available' ? 'default' : d.stock === 'Low' ? 'secondary' : 'destructive'} className="text-[9px] px-2 py-0.5 rounded-lg font-bold">
                    {d.stock}
                  </Badge>
                </div>
                <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{d.name}</h3>
                <p className="text-sm text-muted-foreground mt-2 flex items-start gap-2 leading-relaxed">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" /> {d.address}
                </p>
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-orange-500 font-bold">
                      <Star className="w-4 h-4 fill-current" /> {d.rating}
                    </span>
                    <span className="text-sm text-muted-foreground font-medium">{d.distance} away</span>
                  </div>
                  <span className="font-code text-lg font-bold text-foreground">₹{d.price.split('₹')[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Map Content */}
      <main className="flex-1 bg-muted relative overflow-hidden">
        {/* Real Google Maps Embed */}
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={simpleMapSrc}
          className="grayscale-[0.2] brightness-[1.05]"
        ></iframe>

        {/* Selected Agency Card Overlay */}
        <div className="absolute bottom-10 left-10 right-10 md:right-auto md:w-[400px] z-20">
          <div className="p-8 bg-white border border-border rounded-[32px] shadow-2xl space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">{selected.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {selected.distance} from your location
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex-1 h-12 rounded-xl border-border font-bold hover:bg-muted">
                <Phone className="w-4 h-4 mr-2" /> Call Agency
              </Button>
              <Button className="flex-1 h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold shadow-lg shadow-primary/20">
                Directions
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
