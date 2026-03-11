"use client"

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp, TrendingDown, Clock, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const CITIES = [
  { name: 'Mumbai', state: 'Maharashtra', price: 950.50, trend: 'down', change: 12.00, updated: '2 hours ago' },
  { name: 'Delhi', state: 'Delhi', price: 903.00, trend: 'up', change: 5.00, updated: '1 hour ago' },
  { name: 'Bangalore', state: 'Karnataka', price: 975.00, trend: 'stable', change: 0.00, updated: '4 hours ago' },
  { name: 'Chennai', state: 'Tamil Nadu', price: 960.00, trend: 'down', change: 2.50, updated: '30 mins ago' },
  { name: 'Kolkata', state: 'West Bengal', price: 925.00, trend: 'up', change: 8.00, updated: '5 hours ago' },
  { name: 'Hyderabad', state: 'Telangana', price: 982.00, trend: 'down', change: 4.00, updated: '1 day ago' },
  { name: 'Ahmedabad', state: 'Gujarat', price: 955.00, trend: 'stable', change: 0.00, updated: '10 mins ago' },
  { name: 'Pune', state: 'Maharashtra', price: 948.50, trend: 'up', change: 1.50, updated: '3 hours ago' },
];

export default function PricesPage() {
  const [search, setSearch] = useState('');
  const [cylinderType, setCylinderType] = useState('14.2kg');

  const filteredCities = CITIES.filter(city => 
    city.name.toLowerCase().includes(search.toLowerCase()) || 
    city.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">LPG Price Dashboard</h1>
          <p className="text-steel max-w-xl">
            Real-time price updates for all major Indian cities. Subscribe to alerts to get notified when prices drop in your area.
          </p>
        </div>
        <Button className="bg-primary hover:bg-secondary flex items-center gap-2">
          <Bell className="w-4 h-4" /> Subscribe to Alerts
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-6 bg-card rounded-2xl border border-white/5">
        <Tabs defaultValue="14.2kg" onValueChange={setCylinderType} className="w-full md:w-auto">
          <TabsList className="bg-background border border-white/5">
            <TabsTrigger value="5kg">5 kg</TabsTrigger>
            <TabsTrigger value="14.2kg">14.2 kg</TabsTrigger>
            <TabsTrigger value="19kg">19 kg</TabsTrigger>
            <TabsTrigger value="47.5kg">47.5 kg</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel" />
          <Input 
            placeholder="Search city or state..." 
            className="pl-10 bg-background border-white/5"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCities.map((city) => (
          <Card key={city.name} className="bg-card border-white/5 hover:border-primary/50 transition-all cursor-pointer group">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{city.name}</CardTitle>
                  <p className="text-xs text-steel font-medium">{city.state}</p>
                </div>
                <div className={`p-2 rounded-lg ${
                  city.trend === 'up' ? 'bg-destructive/10 text-destructive' : 
                  city.trend === 'down' ? 'bg-success/10 text-success' : 'bg-steel/10 text-steel'
                }`}>
                  {city.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                   city.trend === 'down' ? <TrendingDown className="w-4 h-4" /> : 
                   <span className="text-xs">---</span>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <span className="text-3xl font-code font-bold text-white">₹{city.price.toFixed(2)}</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className={city.trend === 'up' ? 'text-destructive' : city.trend === 'down' ? 'text-success' : 'text-steel'}>
                    {city.change > 0 ? '+' : ''}{city.change.toFixed(2)}
                  </span>
                  <span className="text-steel/50">vs last month</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-steel uppercase tracking-wider font-bold pt-4 border-t border-white/5">
                <Clock className="w-3 h-3" /> Updated {city.updated}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-gradient-to-r from-background to-card border border-white/5 h-[400px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <BarChart3 className="w-16 h-16 text-primary mx-auto opacity-50" />
          <h3 className="text-xl font-bold">Price Analytics Coming Soon</h3>
          <p className="text-steel max-w-sm mx-auto">
            Interactive charts and historic price analysis for all cities will be available in the next update.
          </p>
        </div>
      </div>
    </div>
  );
}

function BarChart3(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}
