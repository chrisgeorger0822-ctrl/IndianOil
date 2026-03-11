"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ChevronRight, Package, MapPin, CreditCard, Flame, Info, AlertTriangle } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Main Booking Flow */}
        <div className="flex-1 space-y-10">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter">Reserve a Refill</h1>
            <p className="text-muted-foreground">Complete your booking in less than 60 seconds.</p>
          </div>

          {/* Custom Stepper */}
          <div className="flex items-center gap-4">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center gap-4 flex-1 last:flex-none">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                  step === s.id ? 'bg-primary/10 border-primary text-primary' : 
                  step > s.id ? 'bg-success/10 border-success text-success' : 'bg-white/5 border-white/10 text-muted-foreground'
                }`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step >= s.id ? 'bg-current text-white' : 'bg-muted text-muted-foreground'
                  }`}>
                    {step > s.id ? <Check className="w-3 h-3" /> : s.id}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">{s.name}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className="h-px bg-white/10 flex-1" />
                )}
              </div>
            ))}
          </div>

          <div className="min-h-[500px]">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: '5kg', label: 'Small Refill', weight: '5 kg', price: '₹350.25', icon: '🔥' },
                    { id: '14.2kg', label: 'Domestic Gas', weight: '14.2 kg', price: '₹950.50', icon: '🏠' },
                    { id: '19kg', label: 'Commercial', weight: '19 kg', price: '₹1,900.75', icon: '🏢' },
                  ].map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`relative p-8 rounded-[32px] border-2 cursor-pointer transition-all duration-300 group ${
                        selectedType === type.id 
                          ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/10' 
                          : 'border-white/5 bg-card/40 hover:border-white/20'
                      }`}
                    >
                      <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{type.icon}</div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{type.weight}</p>
                        <h3 className="text-xl font-bold">{type.label}</h3>
                      </div>
                      <div className="mt-8 pt-6 border-t border-white/5">
                        <p className="text-2xl font-code font-bold text-white">{type.price}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className="absolute top-4 right-4 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex gap-4">
                  <Info className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Domestic cylinders (14.2kg) are subject to subsidy verification. Please ensure your Aadhaar is linked to your consumer ID.
                  </p>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-14 px-10 rounded-2xl text-base font-bold shadow-xl">
                    {loading ? 'Processing...' : 'Delivery Details'} <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="bg-card/40 border-white/5 rounded-[32px] overflow-hidden">
                  <CardContent className="p-10 space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Consumer Number</Label>
                        <Input placeholder="17-digit ID" className="h-12 bg-background/50 border-white/10 rounded-xl focus:ring-primary" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mobile Number</Label>
                        <Input placeholder="+91 XXXX XXX XXX" className="h-12 bg-background/50 border-white/10 rounded-xl" />
                      </div>
                      <div className="md:col-span-2 space-y-3">
                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Detailed Address</Label>
                        <textarea className="w-full min-h-[100px] bg-background/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Flat/House No, Building Name, Landmark..." />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between items-center pt-4">
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-white">
                    Modify Selection
                  </Button>
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-14 px-10 rounded-2xl text-base font-bold shadow-xl">
                    Proceed to Payment <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-8 py-12 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/20">
                  <CreditCard className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-4xl font-bold tracking-tighter">Confirm & Pay</h2>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Secure transaction powered by Razorpay. Choose your preferred method.
                  </p>
                </div>
                
                <div className="flex flex-col gap-3 max-w-xs mx-auto pt-6">
                  <Button className="bg-white text-black hover:bg-white/90 h-14 rounded-2xl font-bold text-base">
                    Pay via UPI (PhonePe/GPay)
                  </Button>
                  <Button variant="outline" className="h-14 rounded-2xl font-bold border-white/10">
                    Debit / Credit Card
                  </Button>
                  <Button variant="ghost" onClick={() => setStep(2)} className="text-muted-foreground">
                    Edit Details
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-[360px] space-y-6">
          <Card className="bg-card/40 border-white/5 rounded-[32px] overflow-hidden sticky top-24">
            <CardContent className="p-8 space-y-6">
              <h4 className="font-bold text-lg">Order Summary</h4>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Product</span>
                  <span className="font-bold text-white">{selectedType} Refill</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-success font-bold">Priority</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (5%)</span>
                  <span className="font-bold text-white">₹45.25</span>
                </div>
                <div className="h-px bg-white/5 my-2" />
                <div className="flex justify-between items-end">
                  <span className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Grand Total</span>
                  <span className="text-3xl font-code font-bold text-primary">₹995.75</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 flex gap-3">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />
                <p className="text-[10px] text-destructive leading-relaxed uppercase font-bold tracking-wider">
                  Important: Check for safety seal at time of delivery. Do not accept if broken.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>

      </div>
    </div>
  );
}