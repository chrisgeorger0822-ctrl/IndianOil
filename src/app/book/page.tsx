"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ChevronRight, Package, MapPin, CreditCard, Info, AlertTriangle } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const STEPS = [
  { id: 1, name: 'Selection', icon: Package },
  { id: 2, name: 'Details', icon: MapPin },
  { id: 3, name: 'Payment', icon: CreditCard },
];

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState('14.2kg');
  const [loading, setLoading] = useState(false);

  const nextStep = () => {
    setLoading(true);
    setTimeout(() => {
      setStep(s => s + 1);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-20 max-w-6xl">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Main Booking Flow */}
        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tighter text-foreground leading-none">Luxury Reservation</h1>
            <p className="text-xl text-muted-foreground font-medium">Your premium refill is just moments away.</p>
          </div>

          {/* Custom Stepper */}
          <div className="flex items-center gap-6">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center gap-6 flex-1 last:flex-none">
                <div className={`flex items-center gap-3 px-6 py-3 rounded-full border-2 transition-all ${
                  step === s.id ? 'bg-primary/5 border-primary text-primary' : 
                  step > s.id ? 'bg-success/5 border-success text-success' : 'bg-muted border-transparent text-muted-foreground'
                }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${
                    step >= s.id ? 'bg-current text-white' : 'bg-muted-foreground/20 text-muted-foreground'
                  }`}>
                    {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                  </div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] hidden sm:inline">{s.name}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className="h-px bg-border flex-1" />
                )}
              </div>
            ))}
          </div>

          <div className="min-h-[500px]">
            {step === 1 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { id: '5kg', label: 'Compact Refill', weight: '5 kg', price: '₹350.25', icon: '🔥' },
                    { id: '14.2kg', label: 'Domestic Luxe', weight: '14.2 kg', price: '₹950.50', icon: '🏠' },
                    { id: '19kg', label: 'Estate Fuel', weight: '19 kg', price: '₹1,900.75', icon: '🏢' },
                  ].map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`relative p-10 luxury-card cursor-pointer group ${
                        selectedType === type.id 
                          ? 'border-primary ring-2 ring-primary/20 shadow-2xl' 
                          : 'hover:border-primary/30'
                      }`}
                    >
                      <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">{type.icon}</div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{type.weight}</p>
                        <h3 className="text-2xl font-extrabold text-foreground">{type.label}</h3>
                      </div>
                      <div className="mt-10 pt-8 border-t border-border">
                        <p className="text-3xl font-code font-extrabold text-foreground">{type.price}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className="absolute top-6 right-6 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-8 rounded-[32px] bg-secondary/50 border-2 border-primary/5 flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Info className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed font-medium">
                    Domestic cylinders (14.2kg) are subject to subsidy verification. Please ensure your Aadhaar is linked to your consumer ID for a seamless experience.
                  </p>
                </div>

                <div className="flex justify-end pt-8">
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-[20px] text-lg font-extrabold shadow-2xl shadow-primary/30">
                    {loading ? 'Processing Refinement...' : 'Address & Details'} <ChevronRight className="ml-2 w-6 h-6" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <Card className="luxury-card overflow-hidden">
                  <CardContent className="p-12 space-y-10">
                    <div className="grid md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Consumer Identity</Label>
                        <Input placeholder="17-digit ID" className="h-14 bg-muted/30 border-border rounded-2xl focus:ring-primary text-lg" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Contact Mobile</Label>
                        <Input placeholder="+91 XXXX XXX XXX" className="h-14 bg-muted/30 border-border rounded-2xl focus:ring-primary text-lg" />
                      </div>
                      <div className="md:col-span-2 space-y-3">
                        <Label className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Estate Address</Label>
                        <textarea className="w-full min-h-[140px] bg-muted/30 border-2 border-border rounded-2xl p-6 text-lg focus:outline-none focus:ring-4 focus:ring-primary/5 transition-all" placeholder="House/Flat No, Luxury Residence, Landmark..." />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between items-center pt-8">
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground text-lg font-bold">
                    Adjust Selection
                  </Button>
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-[20px] text-lg font-extrabold shadow-2xl shadow-primary/30">
                    Secure Payment <ChevronRight className="ml-2 w-6 h-6" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-10 py-16 animate-in fade-in zoom-in-95 duration-700">
                <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-10 ring-8 ring-primary/5">
                  <CreditCard className="w-14 h-14 text-primary" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-extrabold tracking-tighter text-foreground">Secure Fulfillment</h2>
                  <p className="text-xl text-muted-foreground max-w-sm mx-auto font-medium">
                    Encrypted transactions powered by elite financial providers.
                  </p>
                </div>
                
                <div className="flex flex-col gap-5 max-w-sm mx-auto pt-10">
                  <Button className="bg-foreground text-white hover:bg-foreground/90 h-16 rounded-[20px] font-extrabold text-lg shadow-xl shadow-foreground/20">
                    Priority UPI (PhonePe/GPay)
                  </Button>
                  <Button variant="outline" className="h-16 rounded-[20px] font-extrabold text-lg border-2 border-border hover:bg-muted">
                    Debit / Credit Card
                  </Button>
                  <Button variant="ghost" onClick={() => setStep(2)} className="text-muted-foreground font-bold">
                    Review Details
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-[400px] space-y-8">
          <Card className="luxury-card overflow-hidden sticky top-28">
            <CardContent className="p-10 space-y-8">
              <h4 className="font-extrabold text-2xl tracking-tight">Booking Summary</h4>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground font-medium">Selected Refill</span>
                  <span className="font-black text-foreground">{selectedType} Luxe</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground font-medium">Service Tier</span>
                  <span className="text-primary font-black uppercase tracking-wider text-sm">Concierge</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground font-medium">Tax & Duties</span>
                  <span className="font-black text-foreground">₹45.25</span>
                </div>
                <div className="h-px bg-border my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-muted-foreground font-black uppercase text-[11px] tracking-[0.3em]">Total Investment</span>
                  <span className="text-4xl font-code font-black text-primary">₹995.75</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-destructive/5 border border-destructive/10 flex gap-4">
                <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                <p className="text-[11px] text-destructive leading-relaxed uppercase font-black tracking-widest">
                  Elite Protocol: Confirm safety seal integrity upon arrival.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>

      </div>
    </div>
  );
}