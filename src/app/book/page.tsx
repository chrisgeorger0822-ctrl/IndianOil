"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, ChevronRight, Package, MapPin, CreditCard, Info, AlertTriangle, Cuboid } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const STEPS = [
  { id: 1, name: 'Choose Size', icon: Cuboid },
  { id: 2, name: 'Your Details', icon: MapPin },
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
    <div className="container mx-auto px-4 py-16 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Main Booking Flow */}
        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground">Book Your <span className="text-primary italic">Cylinder.</span></h1>
            <p className="text-xl text-muted-foreground font-medium">Follow these simple steps to place your order.</p>
          </div>

          {/* Stepper */}
          <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center gap-4 flex-1 last:flex-none">
                <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all duration-300 ${
                  step === s.id ? 'bg-primary/5 border-primary shadow-lg' : 
                  step > s.id ? 'bg-success/5 border-success text-success' : 'bg-muted border-transparent text-muted-foreground'
                }`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    step >= s.id ? 'bg-primary text-white' : 'bg-muted-foreground/20 text-muted-foreground'
                  }`}>
                    {step > s.id ? <Check className="w-5 h-5" /> : <s.icon className="w-4 h-4" />}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap">{s.name}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className="h-[1px] bg-border min-w-[20px] flex-1" />
                )}
              </div>
            ))}
          </div>

          <div className="min-h-[500px] relative">
            {step === 1 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: '5kg', label: 'Small', weight: '5 kg', price: '₹350.25', icon: '🌟' },
                    { id: '14.2kg', label: 'Regular', weight: '14.2 kg', price: '₹950.50', icon: '🔥' },
                    { id: '19kg', label: 'Commercial', weight: '19 kg', price: '₹1,900.75', icon: '🏢' },
                  ].map((type) => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`relative p-8 rounded-3xl border-2 transition-all cursor-pointer group ${
                        selectedType === type.id 
                          ? 'border-primary bg-primary/5 shadow-xl' 
                          : 'bg-white border-border hover:border-primary/30'
                      }`}
                    >
                      <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">{type.icon}</div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{type.weight}</p>
                        <h3 className="text-2xl font-bold text-foreground">{type.label}</h3>
                      </div>
                      <div className="mt-8 pt-6 border-t border-border/50">
                        <p className="text-3xl font-code font-bold text-foreground">{type.price}</p>
                      </div>
                      {selectedType === type.id && (
                        <div className="absolute top-6 right-6 w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                          <Check className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100 flex gap-6 items-start">
                  <Info className="w-6 h-6 text-blue-600 shrink-0" />
                  <p className="text-sm text-blue-800 leading-relaxed font-medium">
                    The 14.2 kg cylinder is our standard size for home use. Please ensure your mobile number is linked to your Indane account to get the subsidy.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:-translate-y-1">
                    {loading ? 'Processing...' : 'Next: Your Details'} <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
                <Card className="rounded-3xl shadow-lg border-border">
                  <CardContent className="p-10 space-y-10">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Customer ID</Label>
                        <Input placeholder="Enter your 17-digit ID" className="h-14 bg-muted/20 border-border rounded-xl focus:ring-primary/20 text-lg" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Mobile Number</Label>
                        <Input placeholder="+91 XXXXX XXXXX" className="h-14 bg-muted/20 border-border rounded-xl focus:ring-primary/20 text-lg" />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Delivery Address</Label>
                        <textarea className="w-full min-h-[120px] bg-muted/20 border border-border rounded-xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium resize-none" placeholder="House No, Floor, Street, Landmark..." />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="flex justify-between items-center">
                  <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-foreground font-bold h-12">
                    Back
                  </Button>
                  <Button onClick={nextStep} disabled={loading} className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 transition-all hover:-translate-y-1">
                    Next: Payment <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-10 py-16 animate-in fade-in zoom-in-95 duration-700">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 ring-8 ring-primary/5 shadow-inner">
                  <CreditCard className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold tracking-tight text-foreground">Secure Payment</h2>
                  <p className="text-lg text-muted-foreground max-w-sm mx-auto">
                    Choose your preferred payment method below. All transactions are safe and secure.
                  </p>
                </div>
                
                <div className="flex flex-col gap-4 max-w-xs mx-auto pt-8">
                  <Button className="bg-black text-white hover:bg-black/90 h-14 rounded-xl font-bold text-lg shadow-lg">
                    Pay with UPI
                  </Button>
                  <Button variant="outline" className="h-14 rounded-xl font-bold text-lg border-border hover:bg-muted bg-white shadow-sm">
                    Debit / Credit Card
                  </Button>
                  <Button variant="ghost" className="h-14 rounded-xl font-bold text-lg border-border hover:bg-muted bg-white shadow-sm">
                    Cash on Delivery
                  </Button>
                  <Button variant="ghost" onClick={() => setStep(2)} className="text-muted-foreground font-bold uppercase tracking-wider text-[10px] mt-4">
                    Update Delivery Details
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="w-full lg:w-[380px] space-y-8 sticky top-32">
          <Card className="rounded-3xl shadow-xl border-border overflow-hidden bg-white">
            <CardContent className="p-8 space-y-8">
              <h4 className="font-bold text-2xl tracking-tight">Booking Summary</h4>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-bold text-foreground">{selectedType} Indane</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-primary font-bold text-sm px-3 py-1 bg-primary/5 rounded-full">Fast Track</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground">Taxes</span>
                  <span className="font-bold text-foreground">₹45.25</span>
                </div>
                <div className="h-px bg-border/50 my-2" />
                <div className="flex justify-between items-end">
                  <span className="text-muted-foreground font-bold text-sm uppercase tracking-wider">Total Amount</span>
                  <span className="text-4xl font-code font-bold text-primary">₹995.75</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-orange-50 border border-orange-100 flex gap-4">
                <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-xs text-orange-800 leading-relaxed font-medium">
                  Please check the weight and seal of the cylinder at the time of delivery.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>

      </div>
    </div>
  );
}
