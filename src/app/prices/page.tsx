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
    <div className="container mx-auto px-4 py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight">Gas Prices Today</h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Check the latest LPG prices in your city. Prices are updated daily based on government rates.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 flex items-center gap-2 h-12 px-6 rounded-xl font-bold shadow-lg shadow-primary/20">
          <Bell className="w-4 h-4" /> Get Price Alerts
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-6 bg-white rounded-2xl border border-border shadow-md">
        <Tabs defaultValue="14.2kg" onValueChange={setCylinderType} className="w-full md:w-auto">
          <TabsList className="bg-muted border border-border p-1 h-12 rounded-xl">
            <TabsTrigger value="5kg" className="rounded-lg px-6 font-bold">5 kg</TabsTrigger>
            <TabsTrigger value="14.2kg" className="rounded-lg px-6 font-bold">14.2 kg</TabsTrigger>
            <TabsTrigger value="19kg" className="rounded-lg px-6 font-bold">19 kg</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Search your city..." 
            className="pl-12 h-12 bg-muted/30 border-none rounded-xl focus:ring-primary/20 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCities.map((city) => (
          <Card key={city.name} className="bg-white border-border hover:border-primary/40 hover:shadow-xl transition-all cursor-pointer group rounded-[24px]">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{city.name}</CardTitle>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{city.state}</p>
                </div>
                <div className={`p-2 rounded-xl ${
                  city.trend === 'up' ? 'bg-destructive/5 text-destructive' : 
                  city.trend === 'down' ? 'bg-success/5 text-success' : 'bg-muted text-muted-foreground'
                }`}>
                  {city.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                   city.trend === 'down' ? <TrendingDown className="w-4 h-4" /> : 
                   <span className="text-xs">--</span>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <span className="text-3xl font-code font-bold text-foreground">₹{city.price.toFixed(2)}</span>
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className={city.trend === 'up' ? 'text-destructive' : city.trend === 'down' ? 'text-success' : 'text-muted-foreground'}>
                    {city.change > 0 ? '+' : ''}{city.change.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground/60 font-medium">from last month</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase font-bold pt-4 border-t border-border/50">
                <Clock className="w-3 h-3" /> Updated {city.updated}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-12 rounded-[40px] bg-gradient-to-br from-white to-muted border border-border flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
          <TrendingUp className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold">Track Price Trends</h3>
        <p className="text-muted-foreground max-w-md mx-auto font-medium">
          See how gas prices have changed over the last 6 months. (Charts coming soon in our mobile app)
        </p>
      </div>
    </div>
  );
}
