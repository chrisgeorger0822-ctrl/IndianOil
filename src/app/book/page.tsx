"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ChevronRight, Package, MapPin, CreditCard, Info, AlertTriangle, Cuboid } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const STEPS = [
  { id: 1, name: 'Config', icon: Cuboid },
  { id: 2, name: 'Spatial', icon: MapPin },
  { id: 3, name: 'Secured', icon: CreditCard },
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
    <div className="container mx-auto px-4 py-24 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-20 items-start">
        
        {/* Main Booking Flow */}
        <div className="flex-1 space-y-16 perspective-1000">
          <div className="space-y-6">
            <h1 className="text-7xl font-black tracking-tighter text-foreground leading-[0.9]">Orchestrate <br/><span className="text-primary italic">Fulfillment.</span></h1>
            <p className="text-2xl text-muted-foreground font-medium max-w-lg">Configuring your premium energy consignment.</p>
          </div>

          {/* 3D Stepper */}
          <div className="flex items-center gap-8 overflow-x-auto pb-4 no-scrollbar">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center gap-8 flex-1 last:flex-none">
                <div className={`flex items-center gap-4 px-8 py-4 rounded-[24px] border-2 transition-all duration-500 preserve-3d ${
                  step === s.id ? 'bg-primary/5 border-primary shadow-2xl shadow-primary/20 -translate-y-2' : 
                  step > s.id ? 'bg-success/5 border-success text-success' : 'bg-muted border-transparent text-muted-foreground opacity-50'
                }`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transform translate-z-10 shadow-lg ${
                    step >= s.id ? 'bg-primary text-white' : 'bg-muted-foreground/20 text-muted-foreground'
                  }`}>
                    {step > s.id ? <Check className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                  </div>
                  <span className="text-sm font-black uppercase tracking-[0.3em] whitespace-nowrap">{s.name}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className="h-[2px] bg-border min-w-[40px] flex-1" />
                )}
              </div>
            ))}
          </div>

          <div className="min-h-[600px] relative">
            {step === 1 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {[
                    { id: '5kg', label: 'Modular', weight: '5 kg', price: '₹350.25', icon: '💎' },
                    { id: '14.2kg', label: 'Prime', weight: '14.2 kg', price: '₹950.50', icon: '🔥' },
                    { id: '19kg', label: 'Estate', weight: '19 kg', price: '₹1,900.75', icon: '🏛️' },
                  ].map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`relative p-12 luxury-card cursor-pointer group ${
                        selectedType === type.id 
                          ? 'border-primary ring-4 ring-primary/10 shadow-3xl translate-z-20 -translate-y-4' 
                          : 'hover:border-primary/40'
                      }`}
                    >
                      <div className="text-6xl mb-10 group-hover:scale-125 transition-transform duration-500 transform translate-z-10 drop-shadow-xl">{type.icon}</div>
                      <div className="space-y-3">
                        <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em]">{type.weight} SPEC</p>
                        <h3 className="text-3xl font-black text-foreground tracking-tight">{type.label}</h3>
                      </div>
                      <div className="mt-12 pt-10 border-t border-border/50">
                        <p className="text-4xl font-code font-black text-foreground">{type.price}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className="absolute top-8 right-8 w-12 h-12 bg-primary rounded-[20px] flex items-center justify-center shadow-2xl shadow-primary/40 transform translate-z-20 animate-in zoom-in-0 duration-300">
                          <Check className="w-7 h-7 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-10 rounded-[40px] bg-secondary/30 border border-primary/10 flex gap-8 items-start shadow-inner">
                  <div className="w-14 h-14 rounded-[20px] bg-primary/10 flex items-center justify-center shrink-0">
                    <Info className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed font-medium italic">
                    All Prime canisters (14.2kg) undergo neural KYC verification. Ensure Aadhaar synchronization for autonomous subsidy fulfillment.
                  </p>
                </div>

                <div className="flex justify-end pt-10">
                  <Button onClick={nextStep} disabled={loading} className="three-d-btn bg-primary hover:bg-primary/90 h-20 px-16 rounded-[28px] text-xl font-black shadow-3xl shadow-primary/30">
                    {loading ? 'Analyzing Latency...' : 'Spatial Coordinates'} <ChevronRight className="ml-3 w-7 h-7" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
                <Card className="luxury-card overflow-hidden">
                  <CardContent className="p-16 space-y-12">
                    <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-4">
                        <Label className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground ml-2">Consumer ID Protocol</Label>
                        <Input placeholder="17-digit Identifier" className="h-16 bg-muted/20 border-none rounded-[24px] focus:ring-4 focus:ring-primary/10 text-xl font-black px-8" />
                      </div>
                      <div className="space-y-4">
                        <Label className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground ml-2">Mobile Nexus</Label>
                        <Input placeholder="+91 XXXXX XXXXX" className="h-16 bg-muted/20 border-none rounded-[24px] focus:ring-4 focus:ring-primary/10 text-xl font-black px-8" />
                      </div>
                      <div className="md:col-span-2 space-y-4">
                        <Label className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground ml-2">Delivery Estate Coordinates</Label>
                        <textarea className="w-full min-h-[180px] bg-muted/20 border-none rounded-[32px] p-8 text-xl focus:outline-none focus:ring-8 focus:ring-primary/5 transition-all font-medium resize-none" placeholder="Floor, Residence Name, District..." />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between items-center pt-10">
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground text-xl font-black uppercase tracking-widest h-16">
                    Revise Selection
                  </Button>
                  <Button onClick={nextStep} disabled={loading} className="three-d-btn bg-primary hover:bg-primary/90 h-20 px-16 rounded-[28px] text-xl font-black shadow-3xl shadow-primary/30">
                    Finalize Settlement <ChevronRight className="ml-3 w-7 h-7" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-14 py-24 animate-in fade-in zoom-in-95 duration-1000">
                <div className="w-40 h-40 bg-primary/10 rounded-[48px] flex items-center justify-center mx-auto mb-14 ring-[16px] ring-primary/5 shadow-inner transform rotate-12 hover:rotate-0 transition-transform duration-500">
                  <CreditCard className="w-16 h-16 text-primary" />
                </div>
                <div className="space-y-6">
                  <h2 className="text-7xl font-black tracking-tighter text-foreground">Secure <br/>Channel.</h2>
                  <p className="text-2xl text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
                    End-to-end encrypted financial orchestration via sovereign nodes.
                  </p>
                </div>
                
                <div className="flex flex-col gap-6 max-w-sm mx-auto pt-14 perspective-1000">
                  <Button className="three-d-btn bg-foreground text-white hover:bg-foreground/90 h-20 rounded-[28px] font-black text-xl shadow-3xl shadow-black/20">
                    Neural UPI Protocol
                  </Button>
                  <Button variant="outline" className="three-d-btn h-20 rounded-[28px] font-black text-xl border-2 border-border hover:bg-muted bg-white">
                    Direct Card Vault
                  </Button>
                  <Button variant="ghost" onClick={() => setStep(2)} className="text-muted-foreground font-black uppercase tracking-[0.3em] text-xs h-12">
                    Back to Coordinates
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-[450px] space-y-10 sticky top-36">
          <Card className="luxury-card overflow-hidden shadow-4xl transform hover:rotate-y-2 transition-transform duration-700">
            <CardContent className="p-14 space-y-10">
              <h4 className="font-black text-3xl tracking-tighter">Manifest</h4>
              <div className="space-y-8">
                <div className="flex justify-between items-center text-xl">
                  <span className="text-muted-foreground font-medium">Refill Spec</span>
                  <span className="font-black text-foreground">{selectedType}</span>
                </div>
                <div className="flex justify-between items-center text-xl">
                  <span className="text-muted-foreground font-medium">Latency Tier</span>
                  <span className="text-primary font-black uppercase tracking-[0.3em] text-xs px-3 py-1 bg-primary/5 rounded-full">Concierge</span>
                </div>
                <div className="flex justify-between items-center text-xl">
                  <span className="text-muted-foreground font-medium">Protocol Tax</span>
                  <span className="font-black text-foreground price-mono">₹45.25</span>
                </div>
                <div className="h-px bg-border/50 my-6" />
                <div className="flex justify-between items-end">
                  <span className="text-muted-foreground font-black uppercase text-xs tracking-[0.4em]">Total Investment</span>
                  <span className="text-5xl font-code font-black text-primary drop-shadow-sm">₹995.75</span>
                </div>
              </div>

              <div className="p-8 rounded-[32px] bg-destructive/5 border border-destructive/10 flex gap-6 shadow-inner">
                <AlertTriangle className="w-6 h-6 text-destructive shrink-0 mt-1" />
                <p className="text-xs text-destructive leading-relaxed uppercase font-black tracking-[0.2em]">
                  Elite Directive: Verify vacuum seal integrity upon arrival.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>

      </div>
    </div>
  );
}